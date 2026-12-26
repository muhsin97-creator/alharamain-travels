import type { Metadata } from 'next'
import { RegisterForm } from '@/components/register/RegisterForm'
import type { InterestConfig } from '@/components/register/interest-form'
import { contactInfo, umrahTrips } from '@/lib/data'

export const metadata: Metadata = {
    title: { absolute: 'Register your interest | Al-Haramain Travels' },
    description: 'Tell us which Umrah you are interested in, or ask for a custom package around your own dates. No payment, no obligation.',
    alternates: { canonical: '/register' },
    robots: { index: false, follow: true },
}

// Scenery beside each trip (files in public/register). A new trip without an entry gets the dusk photo.
const SCENE: Record<string, string> = {
    'yeah-the-boys-v': 'umbrellas',
    'bridge-to-blessings-3': 'quba',
    'ramadan-umrah-2028': 'taraweeh',
}

const sentence = (s: string) => s.replace(/(?!^)\b[A-Z]/g, (c) => c.toLowerCase())

const config: InterestConfig = {
    site: 'alharamaintravels.com.au',
    home: '/',
    privacy: '/privacy',
    logo: '/logo.png',
    logoLight: '/logo-white.png',
    assets: '/register/',
    subscribe: '/api/subscribe',
    sheet: '/api/sheet',
    web3key: 'b4583fd3-9c0f-4055-9958-459889bef193',
    whatsapp: contactInfo.socials.whatsapp.replace(/\D/g, ''),
    dial: '61',
    phoneExample: 'e.g. 0400 000 000',
    trips: umrahTrips
        .filter((t) => !t.expired)
        .map((t) => ({
            id: t.slug,
            name: t.name,
            detail: `${sentence(t.subtitle)}, ${parseInt(t.duration, 10)} days`,
            scene: SCENE[t.slug] ?? 'dusk',
        })),
    nextTrip: { name: 'Next trip in 2027', detail: 'Be first to hear about it' },
    cities: ['Perth', 'Melbourne', 'Sydney', 'Brisbane'],
    fullDetail: 'Flights, visa, hotels and transport',
    landDetail: 'Everything except international flights',
}

export default function RegisterPage() {
    return (
        <main>
            <RegisterForm config={config} />
            <noscript>
                <style>{'.ahf{display:none}'}</style>
                <p style={{ padding: 32 }}>
                    This form needs JavaScript. Please <a href="/contact">use our contact page</a> or{' '}
                    <a href={contactInfo.socials.whatsapp}>message us on WhatsApp</a>.
                </p>
            </noscript>
        </main>
    )
}
