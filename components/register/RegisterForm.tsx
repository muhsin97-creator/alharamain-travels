'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { mountInterestForm, shellHTML, type InterestConfig } from './interest-form'
import './interest-form.css'

const fonts = { '--ahf-display': 'var(--font-poppins)', '--ahf-body': 'var(--font-montserrat)' } as CSSProperties

/**
 * The form itself is plain JavaScript (interest-form.js) so the UK site can run the very same file.
 * The first question is rendered on the server, so it is on screen before any script has loaded.
 */
export function RegisterForm({ config }: { config: InterestConfig }) {
    const ref = useRef<HTMLDivElement>(null)
    const [shell] = useState(() => ({ __html: shellHTML(config) }))

    useEffect(() => {
        if (!ref.current) return
        return mountInterestForm(ref.current, config)
    }, [config])

    return <div ref={ref} className="ahf" data-step="trip" style={fonts} dangerouslySetInnerHTML={shell} suppressHydrationWarning />
}
