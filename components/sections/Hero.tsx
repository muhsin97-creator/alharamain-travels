import Link from 'next/link'
import type { CSSProperties } from 'react'
import { Button } from '@/components/ui/button'
import { HeroVideo } from '@/components/video/HeroVideo'
import { HeroScrollFade } from '@/components/ui/motion-extras'

// Stagger for the CSS entrance (see .hero-rise in globals.css). CSS, not JS, so the
// headline is never left invisible on a slow or throttled device.
const rise = (i: number): CSSProperties => ({ animationDelay: `${0.15 + i * 0.09}s` })

// Full-screen reel of our trips with the promise set low and large, on the same left edge as the logo.
export function Hero() {
    return (
        <section className="relative isolate flex min-h-[100dvh] items-end overflow-hidden bg-charcoal text-white">
            <div className="hero-settle absolute inset-0 -z-10">
                <HeroVideo />
                <div className="scrim-hero absolute inset-0" />
            </div>

            <HeroScrollFade className="container-x">
                <div className="pb-12 pt-32 md:pb-16">
                    <h1
                        className="hero-rise max-w-[13em] text-[clamp(2.7rem,7vw,5.5rem)] font-semibold leading-[1] tracking-[-0.045em] text-white"
                        style={rise(0)}>
                        The journey of a lifetime, handled with care.
                    </h1>
                    <div className="mt-7 flex flex-col gap-8 md:mt-9 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                        <p className="hero-rise max-w-[44ch] text-[1.08rem] leading-relaxed text-white/85 md:text-[1.2rem]" style={rise(1)}>
                            We look after your Umrah from Australia, so your heart is free to do what it came to do.
                        </p>
                        <div className="hero-rise flex shrink-0 flex-wrap gap-3.5" style={rise(2)}>
                            <Button asChild size="lg">
                                <Link href="/services/umrah">View Umrah trips</Link>
                            </Button>
                            <Button asChild size="lg" variant="outline-light">
                                <a href="#enquire">Enquire now</a>
                            </Button>
                        </div>
                    </div>
                </div>
            </HeroScrollFade>
        </section>
    )
}
