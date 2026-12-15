'use client'

import { useState } from 'react'
import Link from 'next/link'
import s from './links.module.css'
import { SuccessTick } from '@/components/ui/success-tick'

const WEB3FORMS_KEY = 'b4583fd3-9c0f-4055-9958-459889bef193'

export function NewsletterTile({ delay = 0 }: { delay?: number }) {
    const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        const form = new FormData(e.currentTarget)
        if (form.get('botcheck')) return
        const email = String(form.get('email') || '')
        setStatus('sending')
        fetch('/api/subscribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, type: 'newsletter' }),
            keepalive: true,
        }).catch(() => {})
        try {
            const res = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({
                    access_key: WEB3FORMS_KEY,
                    subject: 'New newsletter subscriber (links page)',
                    from_name: 'Al-Haramain Travels Website',
                    form: 'Newsletter: weekly newsletter, blogs and Umrah updates',
                    email,
                    page: '/links',
                }),
            })
            const json = await res.json()
            if (!json.success) throw new Error(json.message)
            setStatus('done')
        } catch {
            setStatus('error')
        }
    }

    return (
        <div className={`${s.tile} ${s.rise} ${s.span4}`} style={{ animationDelay: `${delay}ms` }}>
            <div className={s.content}>
                <div className={s.eyebrow}>Weekly email</div>
                <div className={s.title} style={{ marginTop: 6 }}>Trip dates, guides and Umrah updates</div>
                {status === 'done' ? (
                    <div role="status" aria-live="polite" className="flex items-center gap-3" style={{ marginTop: 14 }}>
                        <SuccessTick size={44} className="mx-0 shrink-0" />
                        <p className={s.ok} style={{ margin: 0 }}>JazakAllahu khair, you are on the list.</p>
                    </div>
                ) : (
                    <form className={s.form} onSubmit={onSubmit}>
                        <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
                        <label htmlFor="links-email" className="sr-only">Email address</label>
                        <input
                            id="links-email"
                            name="email"
                            type="email"
                            required
                            autoComplete="email"
                            placeholder="Your email"
                            className={s.input}
                        />
                        <button type="submit" className={s.btn} disabled={status === 'sending'}>
                            {status === 'sending' ? 'Joining…' : 'Join'}
                        </button>
                    </form>
                )}
                {status === 'error' && (
                    <p className={s.note} role="alert">That didn&apos;t go through. Check your email address and try again.</p>
                )}
                {status !== 'done' && (
                    <p className={s.note}>
                        Unsubscribe any time. <Link href="/privacy">Privacy</Link>
                    </p>
                )}
            </div>
        </div>
    )
}
