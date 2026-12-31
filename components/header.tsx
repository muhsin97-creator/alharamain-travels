'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import React from 'react'
import { useMotionValueEvent, useScroll } from 'motion/react'
import { Button } from '@/components/ui/button'
import { navigationLinks } from '@/lib/data'
import { cn } from '@/lib/utils'

// Transparent over the photo hero, white once scrolled.
export const HeroHeader = () => {
    const [open, setOpen] = React.useState(false)
    const [scrolled, setScrolled] = React.useState(false)
    const [tucked, setTucked] = React.useState(false)
    const pathname = usePathname()
    const { scrollY } = useScroll()

    // Where the last tuck/untuck happened. Comparing against this (not the previous frame)
    // lets slow trackpad scrolling, which moves a pixel or two per frame, still register.
    const anchor = React.useRef(0)
    useMotionValueEvent(scrollY, 'change', (y) => {
        setScrolled(y > 40)
        // hide after the hero while reading down, bring back on any upward scroll
        if (y < 480) {
            setTucked(false)
            anchor.current = y
        } else if (y > anchor.current + 40) {
            setTucked(true)
            anchor.current = y
        } else if (y < anchor.current - 16) {
            setTucked(false)
            anchor.current = y
        }
    })

    const isActive = (href: string) => {
        if (href === '/') return pathname === '/'
        return pathname.startsWith(href)
    }

    React.useEffect(() => {
        setOpen(false)
    }, [pathname])

    React.useEffect(() => {
        if (!open) return
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [open])

    // Links read white on the hero and charcoal on white
    const linkTone = scrolled ? 'text-charcoal hover:text-primary' : 'text-white/90 hover:text-primary'

    return (
        <header
            className={cn(
                'fixed inset-x-0 top-0 z-40 transition-[padding,translate] duration-300 ease-out',
                tucked && !open && '-translate-y-full',
                scrolled ? 'py-2' : 'py-3'
            )}>
            {/* The blur sits on its own layer: on the header itself it would trap the phone menu inside the bar. */}
            <div
                aria-hidden="true"
                className={cn(
                    'absolute inset-0 -z-10 bg-background/95 shadow-[0_1px_0_var(--border)] backdrop-blur-md transition-opacity duration-300',
                    scrolled ? 'opacity-100' : 'opacity-0'
                )}
            />
            <div className="container-x flex items-center justify-between">
                <Link href="/" aria-label="Al-Haramain Travels home" className="relative z-50 flex shrink-0 items-center">
                    <Image
                        src={scrolled && !open ? '/logo-color.svg' : '/logo-white.svg'}
                        alt="Al-Haramain Travels"
                        width={300}
                        height={150}
                        priority
                        className={cn(
                            'w-auto transition-[height] duration-300',
                            scrolled ? 'h-16 lg:h-[4.5rem]' : 'h-20 lg:h-24'
                        )}
                    />
                </Link>

                <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
                    {navigationLinks.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                'font-display text-[0.95rem] font-medium transition-colors duration-200',
                                linkTone,
                                isActive(item.href) && 'text-primary'
                            )}>
                            {item.label}
                        </Link>
                    ))}
                    <Button asChild>
                        <Link href="/contact">Enquire now</Link>
                    </Button>
                </nav>

                <button
                    type="button"
                    onClick={() => setOpen((v) => !v)}
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    className={cn(
                        'relative z-50 -mr-2 flex size-11 items-center justify-center rounded-full lg:hidden',
                        open ? 'text-white' : scrolled ? 'text-charcoal' : 'text-white'
                    )}>
                    {open ? <X className="size-6" /> : <Menu className="size-6" />}
                </button>
            </div>

            {/* Mobile: charcoal panel sliding in from the right (UK .nav-links.open) */}
            <div
                id="mobile-menu"
                inert={!open}
                className={cn(
                    'fixed inset-y-0 right-0 z-40 flex w-[min(82vw,330px)] flex-col justify-center gap-6 bg-charcoal px-10 transition-transform duration-300 ease-out lg:hidden',
                    open ? 'translate-x-0' : 'translate-x-full'
                )}>
                {navigationLinks.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                            'font-display text-lg font-medium text-white transition-colors hover:text-primary',
                            isActive(item.href) && 'text-primary'
                        )}>
                        {item.label}
                    </Link>
                ))}
                <Button asChild className="mt-2 w-fit">
                    <Link href="/contact" onClick={() => setOpen(false)}>
                        Enquire now
                    </Link>
                </Button>
            </div>
            {open && (
                <button
                    type="button"
                    aria-label="Close menu"
                    onClick={() => setOpen(false)}
                    className="fixed inset-0 z-30 bg-black/40 lg:hidden"
                />
            )}
        </header>
    )
}
