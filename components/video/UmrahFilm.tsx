'use client'

import Image from 'next/image'
import { Play } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { umrahFilm, umrahFilmUrl } from '@/lib/umrah-film'

const HOST = 'https://www.youtube-nocookie.com'
const { steps } = umrahFilm

interface UmrahFilmProps {
    /** A photo of ours, shown until someone presses play. Nothing loads from YouTube before then. */
    poster: string
    posterFocus?: string
    /** Steps under the film instead of beside it, for narrow columns */
    stacked?: boolean
    className?: string
}

// The Ministry's film with its steps beside it. Choosing a step plays the film from there, and the
// list follows along as it plays. We talk to the player by message, so no YouTube script runs on our page.
export function UmrahFilm({ poster, posterFocus = '50% 50%', stacked = false, className }: UmrahFilmProps) {
    const [from, setFrom] = useState<number | null>(null)
    const [current, setCurrent] = useState(-1)
    const box = useRef<HTMLDivElement>(null)
    const frame = useRef<HTMLIFrameElement>(null)
    const ready = useRef(false)
    const wanted = useRef<number | null>(null)

    const send = useCallback((message: object) => {
        frame.current?.contentWindow?.postMessage(JSON.stringify(message), HOST)
    }, [])

    const seek = useCallback((at: number) => {
        send({ event: 'command', func: 'seekTo', args: [at, true] })
        send({ event: 'command', func: 'playVideo', args: [] })
    }, [send])

    useEffect(() => {
        if (from === null) return
        // The player only reports its time to a page that says it is listening
        const hello = window.setInterval(() => send({ event: 'listening', id: 'umrah-film', channel: 'widget' }), 400)
        const onMessage = (e: MessageEvent) => {
            if (e.origin !== HOST || e.source !== frame.current?.contentWindow || typeof e.data !== 'string') return
            let data: { info?: { currentTime?: number } | null }
            try { data = JSON.parse(e.data) } catch { return }
            if (!ready.current) {
                ready.current = true
                window.clearInterval(hello)
                if (wanted.current !== null) seek(wanted.current)
                wanted.current = null
            }
            const time = data.info?.currentTime
            // Seeking lands on the nearest frame, which can be a moment before the step
            if (typeof time === 'number') setCurrent(steps.reduce((on, s, i) => (time >= s.at - 1 ? i : on), -1))
        }
        window.addEventListener('message', onMessage)
        return () => {
            window.clearInterval(hello)
            window.removeEventListener('message', onMessage)
        }
    }, [from, seek, send])

    const play = (index: number) => {
        const { at } = steps[index]
        setCurrent(index)
        if (from === null) setFrom(at)
        else if (ready.current) seek(at)
        else wanted.current = at
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        box.current?.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' })
    }

    return (
        <div className={cn('grid gap-6', !stacked && 'lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] lg:gap-10', className)}>
            <div>
                <div ref={box} className="relative aspect-video scroll-mt-24 overflow-hidden rounded-2xl bg-charcoal">
                    {from === null ? (
                        <button
                            type="button"
                            onClick={() => play(0)}
                            aria-label="Play the film: how to perform Umrah, step by step"
                            className="group absolute inset-0 block size-full text-left outline-none focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-primary">
                            <Image
                                src={poster}
                                alt=""
                                fill
                                sizes={stacked ? '(max-width: 800px) 100vw, 768px' : '(max-width: 1024px) 100vw, 740px'}
                                style={{ objectPosition: posterFocus }}
                                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                            />
                            <span className="scrim-b absolute inset-0" />
                            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-5 text-white md:p-7">
                                <span>
                                    <span className="block text-[1.25rem] font-semibold leading-[1.2] tracking-[-0.02em] md:text-[1.6rem]">Watch every step</span>
                                    <span className="mt-1.5 block text-[0.95rem] text-white/85">9 minutes, with English captions</span>
                                </span>
                                <span className="glass glass-gold grid size-14 shrink-0 place-items-center rounded-full border group-hover:scale-105 md:size-16">
                                    <Play className="ml-0.5 size-5 fill-current md:size-6" />
                                </span>
                            </span>
                        </button>
                    ) : (
                        <iframe
                            ref={frame}
                            src={`${HOST}/embed/${umrahFilm.id}?autoplay=1&start=${from}&playsinline=1&rel=0&hl=en&cc_load_policy=1&cc_lang_pref=en&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`}
                            title="How to perform Umrah, step by step, by the Saudi Ministry of Hajj and Umrah"
                            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                            allowFullScreen
                            referrerPolicy="strict-origin-when-cross-origin"
                            className="absolute inset-0 size-full border-0"
                        />
                    )}
                </div>
                <p className="mt-4 text-[0.95rem] text-muted-foreground">
                    Film by the {umrahFilm.owner}, played from{' '}
                    <a href={umrahFilmUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 transition-colors hover:text-ink">
                        its YouTube channel
                    </a>
                    .
                </p>
            </div>

            <ol className={cn('-mx-3 grid content-start gap-1 lg:-my-3', stacked && 'sm:grid-cols-2 lg:my-0')} aria-label="Steps in the film">
                {steps.map((step, i) => (
                    <li key={step.at}>
                        <button
                            type="button"
                            onClick={() => play(i)}
                            aria-current={current === i ? 'step' : undefined}
                            className={cn(
                                'group flex w-full items-center justify-between gap-4 rounded-2xl px-3 py-2.5 text-left outline-none transition-colors duration-300 focus-visible:ring-[3px] focus-visible:ring-primary',
                                stacked ? 'hover:bg-surface aria-[current]:bg-surface' : 'hover:bg-white aria-[current]:bg-white',
                            )}>
                            <span>
                                <span className="sr-only">Play from </span>
                                <span className="block text-[1.15rem] font-semibold leading-snug tracking-[-0.018em] text-ink">{step.name}</span>
                                <span className="block text-[0.98rem] leading-snug text-muted-foreground">{step.line}</span>
                            </span>
                            <Play
                                aria-hidden="true"
                                className="size-4 shrink-0 fill-current text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current]:opacity-100"
                            />
                        </button>
                    </li>
                ))}
            </ol>
        </div>
    )
}
