import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { HeroHeader } from '@/components/header'
import { CityExplorer } from '@/components/discover/CityExplorer'
import { PhotoCreditLine } from '@/components/discover/PlaceStory'
import { SectionHeading } from '@/components/SectionHeading'
import { Footer } from '@/components/sections/Footer'
import { Button } from '@/components/ui/button'
import { photoCredits } from '@/lib/photo-credits'
import { cities, isCity, placeHref, placeLanguages, placesIn } from '@/lib/places'
import { SITE_URL } from '@/lib/site'

interface PageProps {
  params: Promise<{ city: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(cities).map((city) => ({ city }))
}

const about = {
  makkah: 'The Kaaba, Hira, Thawr, Hudaybiyah and more: the places of the seerah in Makkah, what happened at each one, and the Qur’an and hadith it comes from.',
  madinah: 'The Prophet’s Mosque, Quba, Uhud, Badr and more: the places of the seerah in Madinah, what happened at each one, and the Qur’an and hadith it comes from.',
}
const cover = { makkah: 'masjid-al-haram', madinah: 'masjid-an-nabawi' }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city } = await params
  if (!isCity(city)) return {}
  const title = `Historical places in ${cities[city].name}`
  return {
    title,
    description: about[city],
    alternates: { canonical: `/discover/${city}`, languages: placeLanguages(`/discover/${city}`) },
    openGraph: { title, description: about[city], url: `/discover/${city}`, images: [`/discover/og/${cover[city]}.jpg`], type: 'website' },
  }
}

export default async function CityPage({ params }: PageProps) {
  const { city } = await params
  if (!isCity(city)) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `Historical places in ${cities[city].name}`,
    description: about[city],
    url: `${SITE_URL}/discover/${city}`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: placesIn(city).map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `${SITE_URL}${placeHref(p)}` })),
    },
  }

  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HeroHeader />
      <main>
        <CityExplorer initial={city} />

        <section className="bg-surface py-24 md:py-32">
          <div className="container-x">
            <SectionHeading title="See them with a group" intro="Our trips include guided visits in Makkah and Madinah." className="!mb-9" />
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/contact">Enquire now</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/services/umrah">View Umrah trips</Link>
              </Button>
            </div>

            <details className="mt-20 max-w-[70ch] text-[0.9rem] text-muted-foreground">
              <summary className="cursor-pointer font-semibold text-ink">Photo credits</summary>
              <p className="mt-3">These photos are used with thanks to the people who took them. Each was resized and cropped. The rest are our own.</p>
              <ul className="mt-3 space-y-1.5">
                {Object.keys(photoCredits).map((k) => (
                  <li key={k}>
                    <PhotoCreditLine photo={k} />
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
