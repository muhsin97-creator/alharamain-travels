import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowUpRight, CalendarDays, Globe, BookOpen, MapPin, Plane, Instagram, Youtube, Facebook, HandHeart, Send } from 'lucide-react'
import { GlossTile } from '@/components/links/GlossTile'
import { NewsletterTile } from '@/components/links/NewsletterTile'
import { contactInfo, umrahTrips } from '@/lib/data'
import s from '@/components/links/links.module.css'

export const metadata: Metadata = {
    title: { absolute: 'Al-Haramain Travels Australia | Links' },
    description: 'Register your interest, chat on WhatsApp and follow Al-Haramain Travels Australia.',
    alternates: { canonical: '/links' },
    robots: { index: false, follow: true },
}

const YOUTUBE = 'https://www.youtube.com/@Al-HaramainTravels'
// The story agent looks for this address on this page before it posts the "join our channel" stories
const CHANNEL = 'https://www.instagram.com/channel/AbZoUC18J71yTWnl/'

function TikTokIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
        </svg>
    )
}

function WhatsAppIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="22" height="22">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
        </svg>
    )
}

export default function LinksPage() {
    const upcoming = umrahTrips.filter((t) => !t.expired).length
    const waCustom = `${contactInfo.socials.whatsapp}?text=${encodeURIComponent('Assalamu alaikum, I would like to ask about a custom Umrah package.')}`
    // Umrah Badal enquiries go to the team in Makkah
    const waBadal = `https://wa.me/966572375398?text=${encodeURIComponent('Assalamu alaikum, I would like to book an Umrah Badal.')}`

    return (
        <main className={s.page}>
            <link rel="preload" as="image" imageSrcSet="/register/dusk-720.webp 720w, /register/dusk.webp 1100w" imageSizes="(min-width: 900px) 42vw, 100vw" fetchPriority="low" />
            <div className={s.wrap}>
                <header className={s.head}>
                    <div className={s.logoRing}>
                        <Image src="/logo-mark.png" alt="Al-Haramain Travels" width={60} height={60} priority />
                    </div>
                    <h1 className={s.name}>Al-Haramain Travels</h1>
                    <ul className={s.chips} aria-label="What we offer">
                        {['Umrah trips', 'Umrah companion', 'Custom packages', 'Umrah Badal'].map((c) => (
                            <li key={c} className={s.chip}>{c}</li>
                        ))}
                    </ul>
                </header>

                <div className={s.grid}>
                    <GlossTile href="/register" className={`${s.span4} ${s.photo}`} delay={60}>
                        <Image src="/gallery/kaaba.jpg" alt="" fill sizes="460px" className={s.photoImg} priority />
                        <div className={s.photoShade} />
                        <ArrowUpRight className={s.arrow} size={20} />
                        <div className={s.content}>
                            <div className={`${s.title} ${s.titleLg}`}>Register your interest</div>
                            <div className={s.sub}>Dates and pricing are being finalised. Register and you hear first.</div>
                        </div>
                    </GlossTile>

                    <GlossTile href={contactInfo.socials.whatsapp} className={`${s.span2} ${s.gold}`} delay={120}>
                        <ArrowUpRight className={s.arrow} size={18} />
                        <span className={`${s.iconChip} ${s.content}`}><WhatsAppIcon /></span>
                        <div className={s.content}>
                            <div className={s.title}>WhatsApp us</div>
                            <div className={s.sub}>{contactInfo.whatsapp}</div>
                        </div>
                    </GlossTile>

                    <GlossTile href="/services/umrah" className={s.span2} delay={160}>
                        <ArrowUpRight className={s.arrow} size={18} />
                        <span className={`${s.iconChip} ${s.content}`}><CalendarDays size={20} /></span>
                        <div className={s.content}>
                            <div className={s.title}>Umrah trips</div>
                            <div className={s.sub}>{upcoming > 0 ? `${upcoming} upcoming groups` : 'See our groups'}</div>
                        </div>
                    </GlossTile>

                    <GlossTile href={CHANNEL} className={`${s.span4} ${s.row}`} delay={180}>
                        <ArrowUpRight className={s.arrow} size={18} />
                        <div className={s.content} style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                            <span className={s.iconChip}><Send size={20} /></span>
                            <div>
                                <div className={s.title}>Join our Instagram channel</div>
                                <div className={s.sub}>Umrah reminders and trip videos</div>
                            </div>
                        </div>
                    </GlossTile>

                    <GlossTile href={contactInfo.socials.instagram} label="Instagram" className={`${s.span1} ${s.social}`} delay={200}>
                        <span className={s.content}><Instagram /></span>
                    </GlossTile>
                    <GlossTile href={contactInfo.socials.tiktok} label="TikTok" className={`${s.span1} ${s.social}`} delay={230}>
                        <span className={s.content}><TikTokIcon /></span>
                    </GlossTile>
                    <GlossTile href={YOUTUBE} label="YouTube" className={`${s.span1} ${s.social}`} delay={260}>
                        <span className={s.content}><Youtube /></span>
                    </GlossTile>
                    <GlossTile href={contactInfo.socials.facebook} label="Facebook" className={`${s.span1} ${s.social}`} delay={290}>
                        <span className={s.content}><Facebook /></span>
                    </GlossTile>

                    <GlossTile href={waCustom} className={`${s.span2} ${s.ivory}`} delay={330}>
                        <ArrowUpRight className={s.arrow} size={18} />
                        <span className={`${s.iconChip} ${s.content}`}><Plane size={20} /></span>
                        <div className={s.content}>
                            <div className={s.title}>Custom packages</div>
                            <div className={s.sub}>Your own dates and pace</div>
                        </div>
                    </GlossTile>

                    <GlossTile href={waBadal} className={`${s.span2} ${s.ivory}`} delay={345}>
                        <ArrowUpRight className={s.arrow} size={18} />
                        <span className={`${s.iconChip} ${s.content}`}><HandHeart size={20} /></span>
                        <div className={s.content}>
                            <div className={s.title}>Umrah Badal</div>
                            <div className={s.sub}>For a loved one who has passed</div>
                        </div>
                    </GlossTile>

                    <GlossTile href="/blog" className={s.span2} delay={370}>
                        <ArrowUpRight className={s.arrow} size={18} />
                        <span className={`${s.iconChip} ${s.content}`}><BookOpen size={20} /></span>
                        <div className={s.content}>
                            <div className={s.title}>Umrah guides</div>
                            <div className={s.sub}>Step by step, visas, packing</div>
                        </div>
                    </GlossTile>

                    <GlossTile href="/" className={s.span2} delay={400}>
                        <ArrowUpRight className={s.arrow} size={18} />
                        <span className={`${s.iconChip} ${s.content}`}><Globe size={20} /></span>
                        <div className={s.content}>
                            <div className={s.title}>Our website</div>
                            <div className={s.sub}>Trips, FAQs and more</div>
                        </div>
                    </GlossTile>

                    <NewsletterTile delay={440} />

                    <GlossTile href="https://alharamaintravels.uk/" className={s.span4} delay={480}>
                        <ArrowUpRight className={s.arrow} size={18} />
                        <div className={s.content} style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                            <span className={s.iconChip}><MapPin size={20} /></span>
                            <div>
                                <div className={s.title}>Travelling from the UK or Europe?</div>
                                <div className={s.sub}>Visit Al-Haramain Travels UK</div>
                            </div>
                        </div>
                    </GlossTile>
                </div>

                <p className={s.foot}>© Al-Haramain Travels · {contactInfo.email}</p>
            </div>
        </main>
    )
}
