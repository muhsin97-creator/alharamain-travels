'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from 'motion/react'
import { Button } from '@/components/ui/button'
import { placeImage, placesIn, type Place } from '@/lib/places'
import { cn } from '@/lib/utils'

// The words arrive separately, so the grid stays light. The explorer calls this early, before anyone taps.
export const loadStory = () => import('./PlaceStory')
const PlaceStory = lazy(() => loadStory().then((m) => ({ default: m.PlaceStory })))

const SPRING = { type: 'spring', bounce: 0, duration: 0.6 } as const
const RESTING = 'inset(0px round 999px 999px 0px 0px)'

/** How the photo gets from its tile to its place in the sheet. */
interface Journey {
  top: number
  right: number
  bottom: number
  left: number
  x: number
  y: number
  scale: number
  radius: number
}

const tileFor = (slug: string) => document.querySelector<HTMLElement>(`[data-place="${slug}"]`)

const onScreen = (r: DOMRect) => r.width > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth

interface PlaceSheetProps {
  /** The place in the address bar, or null when none is open. */
  place: Place | null
  onClose: () => void
  onMove: (place: Place) => void
}

// The page for one place, opened over the grid. The tile's own photo travels into the archway, and back
// into the tile on the way out. Everything is driven by one value, so it can be reversed at any moment.
export function PlaceSheet({ place, onClose, onMove }: PlaceSheetProps) {
  const reduce = useReducedMotion()
  const dialog = useRef<HTMLDialogElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const ghost = useRef<HTMLImageElement>(null)
  const journey = useRef<Journey | null>(null)
  const [shown, setShown] = useState<Place | null>(place)
  const [settled, setSettled] = useState(false)

  const t = useMotionValue(0)
  const page = useTransform(t, [0, 0.55], [0, 1])
  const words = useTransform(t, [0.5, 1], [0, 1])
  const rise = useTransform(t, [0.5, 1], [28, 0])

  useMotionValueEvent(t, 'change', (v) => {
    const el = frame.current
    if (!el) return
    const j = journey.current
    if (!j) {
      el.style.opacity = String(v)
      el.style.clipPath = RESTING
      return
    }
    const left = 1 - v
    const top = 24 + (j.radius - 24) * v
    const base = 24 * left
    el.style.opacity = String(Math.min(1, v / 0.1))
    el.style.clipPath =
      v >= 1
        ? RESTING
        : `inset(${j.top * left}px ${j.right * left}px ${j.bottom * left}px ${j.left * left}px round ${top}px ${top}px ${base}px ${base}px)`
    if (ghost.current) ghost.current.style.transform = `translate(${j.x * left}px, ${j.y * left}px) scale(${1 + (j.scale - 1) * left})`
  })

  // Lines the travelling photo up with the tile it came from. Without a tile on screen the sheet just fades.
  const plot = useCallback(
    (p: Place) => {
      journey.current = null
      const el = frame.current
      const img = tileFor(p.slug)?.querySelector('img')
      const photo = ghost.current
      if (!el || !photo) return
      photo.style.display = 'none'
      if (reduce || !img?.naturalWidth) return
      const tile = tileFor(p.slug)!.getBoundingClientRect()
      if (!onScreen(tile)) return
      const to = el.getBoundingClientRect()
      const box = img.getBoundingClientRect() // includes the hover zoom
      const [fx, fy] = (p.focus ?? '50% 50%').split(' ').map((n) => parseFloat(n) / 100)
      const w = img.naturalWidth
      const h = img.naturalHeight
      const from = Math.max(box.width / w, box.height / h)
      const end = Math.max(to.width / w, to.height / h)
      const endX = (to.width - w * end) * fx
      const endY = (to.height - h * end) * fy
      photo.src = img.currentSrc
      Object.assign(photo.style, { display: 'block', width: `${w * end}px`, height: `${h * end}px`, left: `${endX}px`, top: `${endY}px` })
      journey.current = {
        top: tile.top - to.top,
        right: to.right - tile.right,
        bottom: to.bottom - tile.bottom,
        left: tile.left - to.left,
        x: box.left + (box.width - w * from) * fx - to.left - endX,
        y: box.top + (box.height - h * from) * fy - to.top - endY,
        scale: from / end,
        radius: to.width / 2,
      }
    },
    [reduce]
  )

  // The address bar decides what is open. This follows it.
  const wanted = place?.slug ?? null
  useEffect(() => {
    if (place) {
      setShown(place)
      return
    }
    const el = dialog.current
    if (!el?.open || !shown) return
    const tile = tileFor(shown.slug)
    if (tile && !onScreen(tile.getBoundingClientRect())) tile.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' })
    setSettled(false)
    plot(shown)
    const run = animate(t, 0, reduce ? { duration: 0.15 } : SPRING)
    run.then(() => {
      if (t.get() > 0.01) return // opened again on the way out
      el.close()
      setShown(null)
    })
    return () => run.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wanted])

  useLayoutEffect(() => {
    const el = dialog.current
    if (!el || !shown || wanted !== shown.slug) return
    if (!el.open) {
      t.jump(0)
      el.showModal()
      plot(shown)
    } else {
      // moved on to the next place
      if (ghost.current) ghost.current.style.display = 'none'
      scroller.current?.scrollTo({ top: 0, behavior: 'instant' })
    }
    const run = animate(t, 1, reduce ? { duration: 0.15 } : SPRING)
    run.then(() => t.get() > 0.99 && setSettled(true))
    if (!journey.current) setSettled(true)
    return () => run.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown?.slug, wanted])

  const list = shown ? placesIn(shown.city) : []
  const at = shown ? list.findIndex((p) => p.slug === shown.slug) : -1
  const previous = list[(at - 1 + list.length) % list.length]
  const next = list[(at + 1) % list.length]

  return (
    <dialog
      ref={dialog}
      aria-label={shown?.name}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClose={() => {
        // some browsers close on a second Escape whatever we say
        if (wanted) onClose()
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden border-0 bg-transparent p-0 text-foreground backdrop:bg-transparent"
    >
      {shown && (
        <>
          <motion.div aria-hidden="true" style={{ opacity: page }} className="absolute inset-0 bg-background" />

          <motion.div style={{ opacity: words }} className="absolute right-4 top-4 z-20 md:right-8 md:top-8">
            <Button variant="outline" size="icon" onClick={onClose} aria-label={`Close ${shown.name}`} className="bg-white/85">
              <X className="!size-5" />
            </Button>
          </motion.div>

          <div ref={scroller} className="absolute inset-0 overflow-y-auto overflow-x-hidden overscroll-contain">
            <div className="min-h-[calc(100%+1px)] md:grid md:grid-cols-[0.92fr_1fr]">
              <div className="px-5 pt-5 md:sticky md:top-0 md:h-dvh md:p-10 md:pr-0">
                <div ref={frame} className="relative z-10 h-[54dvh] w-full md:h-full">
                  {/* eslint-disable-next-line @next/next/no-img-element -- the tile's own, already loaded photo */}
                  <img ref={ghost} alt="" aria-hidden="true" className="absolute max-w-none origin-top-left will-change-transform" style={{ display: 'none' }} />
                  <SettledPhoto key={shown.slug} place={shown} ready={settled} />
                </div>
              </div>

              <motion.div style={{ opacity: words, y: rise }} className="mx-auto w-full max-w-[41rem] px-6 pb-20 pt-10 md:px-12 md:pb-28 md:pt-28 lg:px-16">
                <p lang="ar" dir="rtl" className="text-left font-quran text-[1.35rem] leading-[1.9] text-soft">
                  {shown.arabic}
                </p>
                <h2 className="mt-1 text-[clamp(2.1rem,4vw,3.3rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-ink">{shown.name}</h2>
                <p className="mb-9 mt-4 text-[1.25rem] leading-snug text-soft">{shown.line}</p>

                <Suspense fallback={<div className="h-[60vh]" />}>
                  <PlaceStory place={shown} />
                </Suspense>

                <div className="mt-14 flex items-center justify-between gap-4 border-t border-border pt-8">
                  <Button variant="outline" size="icon" onClick={() => onMove(previous)} aria-label={`Previous place: ${previous?.name}`}>
                    <ArrowLeft />
                  </Button>
                  <button type="button" onClick={() => onMove(next)} className="group flex items-center gap-4 rounded-full text-right font-semibold text-ink outline-none focus-visible:ring-[3px] focus-visible:ring-primary/40">
                    <span className="text-[1.1rem] leading-tight">{next?.name}</span>
                    <span className="glass glass-gold grid size-12 shrink-0 place-items-center rounded-full border transition-transform duration-300 group-hover:translate-x-1">
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </span>
                  </button>
                </div>
                <p className="mt-10 text-muted-foreground">
                  Would you like to see it with a Shaykh and a group?{' '}
                  <Link href="/services/umrah" className="font-semibold text-ink underline decoration-primary decoration-2 underline-offset-[6px]">
                    View Umrah trips
                  </Link>
                </p>
              </motion.div>
            </div>
          </div>
        </>
      )}
    </dialog>
  )
}

// The full-size photo. It takes over from the travelling one once it has loaded and everything is still.
function SettledPhoto({ place, ready }: { place: Place; ready: boolean }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <Image
      src={placeImage(place)}
      alt={place.alt}
      fill
      sizes="(max-width: 768px) 165vw, 80vw"
      loading="eager"
      onLoad={() => setLoaded(true)}
      style={{ objectPosition: place.focus }}
      className={cn('object-cover', ready && loaded ? 'opacity-100 transition-opacity duration-300' : 'opacity-0')}
    />
  )
}
