'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { useRef, type PointerEvent } from 'react'
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { SectionHeading } from '@/components/SectionHeading'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/ui/reveal'
import { cities, places, type City } from '@/lib/places'

// Our own trip photos, and one public-domain view of the Haram, so no credit is needed on the home page
const views: Record<City, { day: string; dayFocus: string; night: string; nightFocus: string }> = {
  makkah: { day: '/discover/masjid-al-haram.webp', dayFocus: '50% 50%', night: '/register/arch.webp', nightFocus: '50% 86%' },
  madinah: { day: '/register/greendome.webp', dayFocus: '50% 94%', night: '/register/dusk.webp', nightFocus: '50% 60%' },
}

function CityCard({ city }: { city: City }) {
  const { name, line } = cities[city]
  const v = views[city]
  const card = useRef<HTMLAnchorElement>(null)
  const reduce = useReducedMotion()
  // Phones have no pointer to hover with, so there the arch opens as the card comes to the middle of the screen
  const centred = useInView(card, { margin: '-42% 0px -42% 0px' })

  // The second photo is fully clipped until the arch opens, so the browser would only fetch it on the first hover.
  // Fetch it as the section gets close instead.
  const near = useInView(card, { margin: '700px 0px 700px 0px', once: true })

  // The photo leans towards the pointer
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const x = useSpring(useTransform(px, [-0.5, 0.5], [14, -14]), { stiffness: 140, damping: 22 })
  const y = useSpring(useTransform(py, [-0.5, 0.5], [10, -10]), { stiffness: 140, damping: 22 })
  const lean = (e: PointerEvent<HTMLAnchorElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const rest = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <Link
      ref={card}
      href={`/discover/${city}`}
      onPointerMove={lean}
      onPointerLeave={rest}
      data-centred={centred}
      className="city-card group relative isolate block aspect-[4/5] overflow-hidden rounded-2xl bg-charcoal text-white outline-none focus-visible:ring-[3px] focus-visible:ring-primary focus-visible:ring-offset-4 sm:aspect-[16/11] md:aspect-[5/4]"
    >
      <motion.span aria-hidden="true" style={{ x, y }} className="absolute -inset-5 -z-20 block">
        <Image src={v.day} alt="" fill sizes="(max-width: 768px) 190vw, 800px" style={{ objectPosition: v.dayFocus }} className="object-cover" />
      </motion.span>
      <span aria-hidden="true" className="city-arch absolute inset-0 -z-10 block">
        <motion.span style={{ x, y }} className="absolute -inset-5 block">
          {near && <Image src={v.night} alt="" fill loading="eager" sizes="(max-width: 768px) 190vw, 800px" style={{ objectPosition: v.nightFocus }} className="object-cover" />}
        </motion.span>
      </span>
      <span aria-hidden="true" className="scrim-b absolute inset-0 -z-10 block" />

      <span className="absolute inset-x-0 bottom-0 block p-6 md:p-8">
        <span className="block text-[2rem] font-semibold leading-none tracking-[-0.035em] md:text-[2.6rem]">{name}</span>
        <span className="mt-3 block max-w-[34ch] text-[1.02rem] leading-snug text-white/85">{line}</span>
        <span className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-white pl-6 pr-5 font-semibold text-charcoal transition-[background-color] duration-300 group-hover:bg-[#f3dcbd]">
          Explore
          <ChevronRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </span>
    </Link>
  )
}

export function HolyCities() {
  const seerah = places.filter((p) => p.kind === 'seerah').length
  const museums = places.length - seerah

  return (
    <section id="discover" className="bg-background py-24 md:py-32">
      <div className="container-x">
        <Reveal className="mb-12 md:mb-16 md:flex md:items-end md:justify-between md:gap-10">
          <SectionHeading title="Discover the Two Holy Cities" intro={`${seerah} places from the seerah, and ${museums} museums.`} className="!mb-0 max-w-[17em]" />
          <Button asChild variant="outline" className="mt-7 md:mb-1.5 md:mt-0">
            <Link href="/discover/makkah">Historical places and museums</Link>
          </Button>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          <Reveal>
            <CityCard city="makkah" />
          </Reveal>
          <Reveal delay={0.08}>
            <CityCard city="madinah" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
