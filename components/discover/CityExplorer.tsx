'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronRight } from 'lucide-react'
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import { motion, useMotionValue, useMotionValueEvent, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { PlaceSheet, loadStory } from '@/components/discover/PlaceSheet'
import { PlaceTile } from '@/components/discover/PlaceTile'
import { SectionHeading } from '@/components/SectionHeading'
import { cities, findPlace, placeHref, placesIn, type City, type Place } from '@/lib/places'
import { cn } from '@/lib/utils'

const ORDER: City[] = ['makkah', 'madinah']

const spans = {
  feature: 'col-span-2 row-span-2',
  wide: 'col-span-2',
  single: '',
}
// Wider than the tiles themselves, because a landscape photo in a tall tile is cropped at the sides
const sizes = {
  feature: '(max-width: 640px) 155vw, (max-width: 1024px) 94vw, 980px',
  wide: '(max-width: 1024px) 94vw, 590px',
  single: '(max-width: 1024px) 82vw, 520px',
}

const plainClick = (e: MouseEvent) => !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button)

function Bento({ places, onOpen }: { places: Place[]; onOpen: (e: MouseEvent<HTMLAnchorElement>, p: Place) => void }) {
  return (
    <div className="grid grid-flow-dense auto-rows-[46vw] grid-cols-2 gap-3 sm:auto-rows-[250px] md:gap-4 lg:auto-rows-[290px] lg:grid-cols-4">
      {places.map((p) => (
        <PlaceTile key={p.slug} place={p} onOpen={onOpen} quiet={p.span === 'single'} className={spans[p.span]} sizes={sizes[p.span]} />
      ))}
    </div>
  )
}

function CityName({ city, share, active, onGo }: { city: City; share: MotionValue<number>; active: boolean; onGo: (e: MouseEvent, c: City) => void }) {
  const opacity = useTransform(share, [0, 1], [0.5, 1])
  return (
    <motion.a
      href={`/discover/${city}`}
      onClick={(e) => onGo(e, city)}
      aria-current={active ? 'page' : undefined}
      style={{ opacity }}
      className="rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-primary"
    >
      {cities[city].name}
    </motion.a>
  )
}

// Makkah and Madinah side by side on one page. Swipe, or tap a city's name, to move between them.
// Each city still has its own address, and only that city's places are in the page Google receives.
export function CityExplorer({ initial }: { initial: City }) {
  const reduce = useReducedMotion()
  const pathname = usePathname()
  const track = useRef<HTMLDivElement>(null)
  const [both, setBoth] = useState(false)
  const [active, setActive] = useState<City>(initial)
  const current = useRef<City>(initial)
  // The switch at the bottom takes over once the two big names have scrolled away
  const names = useRef<HTMLHeadingElement>(null)
  const namesInView = useInView(names, { initial: true })

  // 0 is Makkah, 1 is Madinah, and everything on the page that slides follows this one number
  const where = useMotionValue(initial === 'madinah' ? 1 : 0)
  const makkah = useTransform(where, (v) => 1 - v)
  const marker = useTransform(where, (v) => `${v * 100}%`)
  const share = { makkah, madinah: where }
  const { scrollX } = useScroll({ container: track, axis: 'x' })

  useEffect(() => {
    const second = setTimeout(() => setBoth(true), 50)
    const words = setTimeout(loadStory, 1500)
    return () => {
      clearTimeout(second)
      clearTimeout(words)
    }
  }, [])

  // The second city has just been added beside the first: stay where the visitor was
  useLayoutEffect(() => {
    const el = track.current
    if (both && el) el.scrollTo({ left: current.current === 'madinah' ? el.clientWidth : 0, behavior: 'instant' })
  }, [both])

  useMotionValueEvent(scrollX, 'change', (x) => {
    const el = track.current
    if (!el || el.scrollWidth < el.clientWidth * 1.5) return
    const v = Math.min(1, Math.max(0, x / el.clientWidth))
    where.set(v)
    const city = v > 0.5 ? 'madinah' : 'makkah'
    if (city === current.current) return
    current.current = city
    setActive(city)
    if (/^\/discover\/\w+$/.test(window.location.pathname)) window.history.replaceState(null, '', `/discover/${city}`)
  })

  const go = (e: MouseEvent, city: City) => {
    const el = track.current
    if (!plainClick(e) || !el || !both) return // before the second city is ready, the link simply loads its page
    e.preventDefault()
    el.scrollTo({ left: ORDER.indexOf(city) * el.clientWidth, behavior: reduce ? 'instant' : 'smooth' })
  }

  // The address bar says which place is open, so Back, Forward and shared links all work
  const [, , , slug] = pathname.split('/')
  const [, , openCity] = pathname.split('/')
  const open = slug ? (findPlace(openCity, slug) ?? null) : null

  const onOpen = useCallback((e: MouseEvent<HTMLAnchorElement>, place: Place) => {
    if (!plainClick(e)) return
    e.preventDefault()
    window.history.pushState(null, '', placeHref(place))
  }, [])

  useEffect(() => {
    document.title = `${open ? `${open.name}, ${cities[open.city].name}` : `Historical places in ${cities[active].name}`} | Al-Haramain Travels`
  }, [open, active])

  return (
    <>
      <section className="relative isolate overflow-hidden bg-charcoal text-white">
        {ORDER.map((city, i) => (
          <motion.div key={city} aria-hidden="true" style={i ? { opacity: where } : undefined} className="absolute inset-0 -z-10">
            <Image src={cities[city].image} alt="" fill sizes="100vw" priority={city === initial} style={{ objectPosition: cities[city].focus }} className="object-cover" />
          </motion.div>
        ))}
        <div aria-hidden="true" className="scrim-hero absolute inset-0 -z-10" />

        <div className="container-x pb-14 pt-52 md:pb-20 md:pt-[19rem]">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-1.5 text-sm text-white/70">
              <li className="flex items-center gap-1.5">
                <Link href="/" className="-my-2 inline-block py-2 transition-colors hover:text-primary">
                  Home
                </Link>
                <ChevronRight className="size-3.5 opacity-60" />
              </li>
              <li className="text-white">{cities[active].name}</li>
            </ol>
          </nav>
          <h1 ref={names} className="flex flex-wrap gap-x-[0.32em] text-[clamp(2.4rem,10.6vw,7.4rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-white">
            <span className="sr-only">Historical places and museums in</span>
            <CityName city="makkah" share={share.makkah} active={active === 'makkah'} onGo={go} />
            <span className="sr-only">and</span>
            <CityName city="madinah" share={share.madinah} active={active === 'madinah'} onGo={go} />
          </h1>
          <div className="mt-6 grid max-w-[44ch] text-[1.08rem] leading-relaxed text-white/85 md:text-[1.2rem]">
            {ORDER.map((city) => (
              <motion.p key={city} style={{ opacity: share[city] }} aria-hidden={city !== active} className="col-start-1 row-start-1">
                {cities[city].line}
              </motion.p>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Historical places and museums" className="relative bg-background pt-20 md:pt-28">
        <div ref={track} className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain">
          {ORDER.filter((city) => both || city === initial).map((city) => (
            <div key={city} inert={city !== active} className="w-full shrink-0 snap-start snap-always">
              <div className="container-x pb-24 md:pb-28">
                <SectionHeading title="Places of the seerah" intro="Tap one to read what happened there." />
                <Bento places={placesIn(city, 'seerah')} onOpen={onOpen} />
                <SectionHeading title="Museums and galleries" intro="To see the story with your own eyes." className="mt-20 md:mt-28" />
                <Bento places={placesIn(city, 'museum')} onOpen={onOpen} />
              </div>
            </div>
          ))}
        </div>

        <div className="pointer-events-none sticky bottom-5 z-20 flex justify-center pb-10 md:bottom-7">
          <nav
            aria-label="Choose a city"
            inert={namesInView}
            className={cn(
              'relative grid grid-cols-2 rounded-full border border-white/70 bg-white/75 p-1.5 font-semibold shadow-[0_14px_40px_-10px_rgba(40,40,40,0.4)] backdrop-blur-xl backdrop-saturate-150 transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
              namesInView ? 'translate-y-6 opacity-0' : 'pointer-events-auto'
            )}
          >
            <span aria-hidden="true" className="absolute inset-1.5">
              <motion.span style={{ x: marker }} className="block h-full w-1/2 rounded-full bg-charcoal" />
            </span>
            {ORDER.map((city) => (
              <a
                key={city}
                href={`/discover/${city}`}
                onClick={(e) => go(e, city)}
                aria-current={city === active ? 'page' : undefined}
                className={cn(
                  'relative grid h-11 min-w-[7.5rem] place-items-center rounded-full px-5 outline-none transition-colors duration-200 focus-visible:ring-[3px] focus-visible:ring-primary',
                  city === active ? 'text-white' : 'text-charcoal'
                )}
              >
                {cities[city].name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <PlaceSheet
        place={open}
        onClose={() => window.history.back()}
        onMove={(p) => window.history.replaceState(null, '', placeHref(p))}
      />
    </>
  )
}
