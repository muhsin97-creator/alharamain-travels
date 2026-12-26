'use client'

import Link from 'next/link'
import { useRef, type CSSProperties, type ReactNode } from 'react'
import s from './links.module.css'

type Props = {
    href: string
    children: ReactNode
    className?: string
    label?: string
    delay?: number
    external?: boolean
}

// A glossy bento tile. The sheen follows the pointer and the tile tilts a touch toward it.
export function GlossTile({ href, children, className = '', label, delay = 0, external }: Props) {
    const ref = useRef<HTMLAnchorElement>(null)

    function onMove(e: React.PointerEvent<HTMLAnchorElement>) {
        const el = ref.current
        if (!el || e.pointerType === 'touch') return
        const r = el.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width
        const y = (e.clientY - r.top) / r.height
        el.style.setProperty('--mx', `${x * 100}%`)
        el.style.setProperty('--my', `${y * 100}%`)
        el.style.setProperty('--rx', `${(0.5 - y) * 6}deg`)
        el.style.setProperty('--ry', `${(x - 0.5) * 8}deg`)
    }

    function onLeave() {
        const el = ref.current
        if (!el) return
        el.style.setProperty('--rx', '0deg')
        el.style.setProperty('--ry', '0deg')
    }

    const isExternal = external ?? /^https?:/.test(href)

    // Our own pages are fetched ahead of time, so they open the moment they are tapped
    const Tag = isExternal ? 'a' : Link

    return (
        <Tag
            ref={ref}
            href={href}
            aria-label={label}
            className={`${s.tile} ${s.rise} ${className}`}
            style={{ animationDelay: `${delay}ms` } as CSSProperties}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
            {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
            {children}
        </Tag>
    )
}
