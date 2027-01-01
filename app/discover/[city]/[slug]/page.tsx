import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { HeroHeader } from '@/components/header'
import { PageHeader } from '@/components/PageHeader'
import { PlaceStory } from '@/components/discover/PlaceStory'
import { PlaceTile } from '@/components/discover/PlaceTile'
import { SectionHeading } from '@/components/SectionHeading'
import { Footer } from '@/components/sections/Footer'
import { Button } from '@/components/ui/button'
import { cities, findPlace, placeHref, placeImage, placeLanguages, places, placesIn } from '@/lib/places'
import { stories } from '@/lib/place-stories'
import { SITE_URL } from '@/lib/site'

interface PageProps {
  params: Promise<{ city: string; slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return places.map((p) => ({ city: p.city, slug: p.slug }))
}

/** The first sentences of the story, cut at a full stop, for search results. */
function summary(line: string, first: string, museum: boolean) {
  let out = line
  for (const sentence of first.split(/(?<=[.?!])\s+/)) {
    if (`${out} ${sentence}`.length > 158) break
    out += ` ${sentence}`
  }
  if (out.length < 90) out += museum ? ' What you will see inside, where it is, and what to know before you go.' : ' What happened there, the Qur’an and hadith it comes from, and how to visit.'
  return out
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city, slug } = await params
  const place = findPlace(city, slug)
  if (!place) return {}
  const cityName = cities[place.city].name
  const title = `${place.name}, ${cityName}`
  const description = summary(place.line, stories[slug].story[0].text, place.kind === 'museum')
  return {
    // Search results cut titles at about 70 characters, so a long name goes without its city.
    title: `${title} | Al-Haramain Travels`.length > 70 ? place.name : title,
    description,
    alternates: { canonical: placeHref(place), languages: placeLanguages(placeHref(place)) },
    openGraph: { title, description, url: placeHref(place), images: [`/discover/og/${slug}.jpg`], type: 'article' },
  }
}

export default async function PlacePage({ params }: PageProps) {
  const { city, slug } = await params
  const place = findPlace(city, slug)
  if (!place) notFound()

  const cityName = cities[place.city].name
  const list = placesIn(place.city)
  const at = list.indexOf(place)
  const nearby = [1, 2, 3].map((n) => list[(at + n) % list.length])

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': place.kind === 'museum' ? 'Museum' : 'TouristAttraction',
        name: place.name,
        alternateName: place.arabic,
        description: place.line,
        url: `${SITE_URL}${placeHref(place)}`,
        image: `${SITE_URL}/discover/og/${slug}.jpg`,
        address: { '@type': 'PostalAddress', addressLocality: cityName, addressCountry: 'SA' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: cityName, item: `${SITE_URL}/discover/${place.city}` },
          { '@type': 'ListItem', position: 3, name: place.name, item: `${SITE_URL}${placeHref(place)}` },
        ],
      },
    ],
  }

  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HeroHeader />
      <main>
        <PageHeader
          title={place.name}
          description={place.line}
          image={placeImage(place)}
          imageAlt={place.alt}
          breadcrumbs={[
            { href: '/', label: 'Home' },
            { href: `/discover/${place.city}`, label: cityName },
            { href: placeHref(place), label: place.name },
          ]}
        >
          <p lang="ar" dir="rtl" className="text-left font-quran text-[1.5rem] leading-[1.9] text-white/80">
            {place.arabic}
          </p>
        </PageHeader>

        <section className="py-20 md:py-28">
          <div className="container-x grid gap-20 lg:grid-cols-[1fr_330px] lg:gap-24">
            <PlaceStory place={place} className="max-w-[42rem]" />
            <aside>
              <h2 className="mb-5 text-[1.3rem] font-semibold text-ink">More places in {cityName}</h2>
              <div className="grid grid-cols-2 gap-3 lg:sticky lg:top-28 lg:grid-cols-1 lg:gap-4">
                {nearby.map((p, i) => (
                  <PlaceTile key={p.slug} quiet place={{ ...p, span: 'single' }} sizes="(max-width: 1024px) 82vw, 400px" className={i === 2 ? 'col-span-2 aspect-[2/1] lg:col-span-1 lg:aspect-[3/2]' : 'aspect-square lg:aspect-[3/2]'} />
                ))}
              </div>
              <Link href={`/discover/${place.city}`} className="mt-6 inline-block font-semibold text-ink underline decoration-primary decoration-2 underline-offset-[6px]">
                All places in {cityName}
              </Link>
            </aside>
          </div>
        </section>

        <section className="bg-surface py-24 md:py-28">
          <div className="container-x">
            <SectionHeading title={`See ${cityName} with a group`} intro="Our trips include guided visits in both cities." className="!mb-9" />
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/contact">Enquire now</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/services/umrah">View Umrah trips</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
