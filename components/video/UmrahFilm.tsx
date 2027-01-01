'use client'

import Image from 'next/image'
import { Play } from 'lucide-react'
import { useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { umrahFilm } from '@/lib/umrah-film'

const { steps } = umrahFilm

interface UmrahFilmProps {
    /** A photo of ours, shown until someone presses play. The film itself is not downloaded before then. */
    poster: string
    posterFocus?: string
    /** Steps under the film instead of beside it, for narrow columns */
    stacked?: boolean
    className?: string
}

function fileForThisConnection(): string {
    const line = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
    return line?.saveData || /2g|3g/.test(line?.effectiveType ?? '') ? umrahFilm.smallFile : umrahFilm.file
}

// The film with its steps beside it. Choosing a step plays the film from there, and the list follows along.
export function UmrahFilm({ poster, posterFocus = '50% 50%', stacked = false, className }: UmrahFilmProps) {
    const [started, setStarted] = useState(false)
    const [current, setCurrent] = useState(-1)
    const box = useRef<HTMLDivElement>(null)
    const video = useRef<HTMLVideoElement>(null)

    const play = (index: number) => {
        const film = video.current
        if (!film) return
        const { at } = steps[index]
        setCurrent(index)
        setStarted(true)
        if (!film.getAttribute('src')) film.src = fileForThisConnection()
        if (film.readyState > 0) film.currentTime = at
        else film.addEventListener('loadedmetadata', () => { film.currentTime = at }, { once: true })
        // Called straight from the tap, or iPhones refuse to play with sound
        film.play().catch(() => {})
        for (const track of film.textTracks) track.mode = 'showing'
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        box.current?.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' })
    }

    // Seeking lands on the nearest frame, which can be a moment before the step
    const follow = (time: number) => setCurrent(steps.reduce((on, s, i) => (time >= s.at - 0.5 ? i : on), 0))

    return (
        <div data-film className={cn('grid gap-6', !stacked && 'lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] lg:gap-10', className)}>
            <div>
                <div ref={box} className="relative aspect-video scroll-mt-24 overflow-hidden rounded-2xl bg-charcoal">
                    <video
                        ref={video}
                        controls={started}
                        playsInline
                        preload="none"
                        tabIndex={started ? undefined : -1}
                        aria-label="How to perform Umrah, step by step"
                        onTimeUpdate={(e) => { if (!e.currentTarget.seeking) follow(e.currentTarget.currentTime) }}
                        className="absolute inset-0 size-full">
                        <track kind="subtitles" src={umrahFilm.captions} srcLang="en" label="English" default />
                    </video>
                    {!started && (
                        <button
                            type="button"
                            onClick={() => play(0)}
                            aria-label="Watch every step, 6 minutes, with English captions: how to perform Umrah"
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
                                    <span className="mt-1.5 block text-[0.95rem] text-white/85">6 minutes, with English captions</span>
                                </span>
                                <span className="glass glass-gold grid size-14 shrink-0 place-items-center rounded-full border group-hover:scale-105 md:size-16">
                                    <Play className="ml-0.5 size-5 fill-current md:size-6" />
                                </span>
                            </span>
                        </button>
                    )}
                </div>
                <p className="mt-4 text-[0.95rem] text-muted-foreground">
                    With thanks to the{' '}
                    <a href={umrahFilm.ownerUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 transition-colors hover:text-ink">
                        {umrahFilm.owner}
                    </a>
                    , who made this film.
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
