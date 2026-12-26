import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import Image from "next/image";
import { HeroHeader } from "@/components/header";
import { PageHeader } from "@/components/PageHeader";
import { Points } from "@/components/Points";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/ui/reveal";
import { TrustBar } from "@/components/sections/TrustBar";
import { CTABand } from "@/components/sections/CTABand";
import { Footer } from "@/components/sections/Footer";
import { aboutContent, whyChooseUs } from "@/lib/data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Al-Haramain Travels was founded by two friends to make guided Umrah from Australia simple, affordable and spiritually rich. Read our story, our values and why pilgrims choose to travel with us.",
  alternates: { canonical: "/about" },
};

const siteUrl = SITE_URL;

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
    { "@type": "ListItem", position: 2, name: "About", item: `${siteUrl}/about` },
  ],
};

const storyPhotos = [
  { src: "/trips/about-iftar.jpg", alt: "Our pilgrims sharing a meal together", shape: "aspect-[3/4]", focus: "object-[50%_38%]" },
  { src: "/trips/ytb-kaaba-pilgrims.jpg", alt: "Our pilgrims before the Kaaba, Masjid al-Haram", shape: "aspect-[3/5]", focus: "object-[50%_72%]" },
  { src: "/trips/about-group.jpg", alt: "One of our Umrah groups in ihram", shape: "aspect-[3/4]", focus: "" },
];

// Shared copy in lib/data.ts still carries a few dashes; this page renders them as commas.
const tidy = (text: string) => text.replace(/\s*[\u2013\u2014]\s*/g, ", ");

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <HeroHeader />

      <PageHeader
        title="Two friends, one purpose"
        description="Guiding Australians to Makkah and Madinah, by people who have walked the path themselves."
        image="/trips/ytb-nabawi-umbrellas.jpg"
        imageAlt="Beneath the canopies of Masjid an-Nabawi"
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/about", label: "About" },
        ]}
      />

      {/* Our story, then three photos from our own trips standing as an arcade */}
      <section className="bg-background pt-24 md:pt-32">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              title="Founded to serve the pilgrim, not the itinerary"
              intro="We began as two friends who wanted Umrah to be simple for Australian Muslims."
            />
            <div className="space-y-5 text-[1.08rem] text-muted-foreground md:columns-2 md:gap-14 [&>p]:break-inside-avoid">
              {aboutContent.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
          <div className="mt-16 grid grid-cols-3 items-end gap-3 md:mt-24 md:gap-5">
            {storyPhotos.map((photo, i) => (
              <Reveal key={photo.src} delay={i * 0.1} y={44}>
                <div className={cn("arch relative bg-surface", photo.shape)}>
                  <Image src={photo.src} alt={photo.alt} fill sizes="33vw" className={cn("object-cover", photo.focus)} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TrustBar />

      {/* Mission and vision */}
      <section className="bg-surface py-24 md:py-32">
        <div className="container-x grid gap-14 md:grid-cols-2 md:gap-16">
          {[
            { title: "Our mission", text: aboutContent.mission },
            { title: "Our vision", text: aboutContent.vision },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08} className="statement text-[clamp(1.5rem,2.3vw,2rem)] leading-[1.22]">
              <h2>{item.title}.</h2> <p className="text-soft">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-background py-24 md:py-32">
        <div className="container-x">
          <Reveal>
            <SectionHeading title="What we stand for" intro="Four principles behind every booking, every group and every conversation." />
          </Reveal>
          <Points items={aboutContent.values} />
        </div>
      </section>

      {/* Why pilgrims choose us, beside one tall archway */}
      <section className="bg-surface py-24 md:py-32">
        <div className="container-x grid gap-14 md:grid-cols-[0.72fr_1fr] md:gap-16 lg:gap-24">
          <Reveal y={44} className="md:sticky md:top-28 md:self-start">
            <div className="arch relative aspect-[4/5] bg-border">
              <Image
                src="/trips/ytb-date-farm.jpg"
                alt="Our group visiting a date farm in Madinah"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div className="self-center">
            <Reveal>
              <SectionHeading title="Why pilgrims choose us" intro="What travelling with us feels like, from the first call to the flight home." />
            </Reveal>
            <Points
              items={whyChooseUs.map((item) => ({ title: item.title, description: tidy(item.description) }))}
              className="md:grid-cols-1"
            />
          </div>
        </div>
      </section>

      <CTABand />
      <Footer />
    </div>
  );
}
