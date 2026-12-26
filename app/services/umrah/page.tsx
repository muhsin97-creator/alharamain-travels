import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HeroHeader } from "@/components/header";
import { PageHeader } from "@/components/PageHeader";
import { Points } from "@/components/Points";
import { SectionHeading } from "@/components/SectionHeading";
import { TripCard } from "@/components/TripCard";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { ScrollStrip } from "@/components/ui/scroll-strip";
import { CTABand } from "@/components/sections/CTABand";
import { Footer } from "@/components/sections/Footer";
import { umrahTrips, journeySteps, umrahCompanionServices } from "@/lib/data";

export const metadata: Metadata = {
  title: "Umrah Trips & Packages from Australia",
  description:
    "Guided Umrah trips from Sydney and Melbourne with flights, Umrah visa, hotels near the Haram and experienced Shaykhs. See upcoming departures, how booking works and our private Umrah Companion service.",
  alternates: { canonical: "/services/umrah" },
};

export default function UmrahTripsPage() {
  const upcoming = umrahTrips.filter((t) => !t.expired);
  const past = umrahTrips.filter((t) => t.expired);

  return (
    <div className="min-h-screen bg-background">
      <HeroHeader />

      <PageHeader
        title="Umrah trips from Australia"
        description="Departures from Sydney and Melbourne, with flights, visa, hotels and experienced Shaykhs."
        image="/gallery/kaaba.jpg"
        imageAlt="The Holy Kaaba, Masjid al-Haram, Makkah"
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/services/umrah", label: "Umrah Trips" },
        ]}
      />

      {/* Upcoming */}
      <section className="bg-background py-24 md:py-32">
        <div className="container-x">
          <Reveal>
            <SectionHeading title="Choose your trip" intro="Every group travels with a Shaykh and group leaders, and everything is arranged before you fly." />
          </Reveal>

          {upcoming.length > 0 ? (
            <>
              <div className="grid gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                {upcoming.map((trip, i) => (
                  <Reveal key={trip.slug} delay={i * 0.1} y={44}>
                    <TripCard trip={trip} />
                  </Reveal>
                ))}
              </div>
              <p className="mt-14 max-w-[56ch] text-muted-foreground">
                Prices are per person. Final inclusions, hotels and dates are confirmed when you enquire.
              </p>
            </>
          ) : (
            <Reveal>
              <p className="max-w-[48ch] text-[1.15rem] text-muted-foreground">
                New dates are being finalised. Enquire now and we will let you know as soon as the
                next departure opens.
              </p>
              <Button asChild size="lg" className="mt-7">
                <Link href="/contact">Enquire now</Link>
              </Button>
            </Reveal>
          )}
        </div>
      </section>

      {/* How booking works */}
      <section className="bg-surface py-24 md:py-32">
        <div className="container-x">
          <Reveal>
            <SectionHeading title="How booking works" intro="Four steps from your first call to landing in Makkah with your group." />
          </Reveal>
          <Points items={journeySteps} ordered />
        </div>
      </section>

      {/* Umrah Companion */}
      <section id="companion" className="scroll-mt-24 bg-background py-24 md:py-32">
        <div className="container-x grid gap-14 md:grid-cols-[0.72fr_1fr] md:gap-16 lg:gap-24">
          <Reveal y={44} className="md:sticky md:top-28 md:self-start">
            <div className="arch relative aspect-[4/5] bg-surface">
              <Image
                src="/email/a-trip-walking-together.jpg"
                alt="Two of our pilgrims walking arm in arm"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <SectionHeading
                title="Umrah Companion"
                intro="A private guide for your family or a few friends, from the airport to your last tawaf."
                className="mb-7 md:mb-8"
              />
              <p className="max-w-[56ch] text-[1.08rem] text-muted-foreground">
                Umrah is deeply personal. Our companions give you dedicated support throughout your trip,
                so every part of it is smooth, comfortable and correct according to the Qur&rsquo;an and Sunnah.
              </p>
              <Button asChild size="lg" className="mb-14 mt-8">
                <Link href="/contact">Enquire now</Link>
              </Button>
            </Reveal>
            <Points
              items={umrahCompanionServices.map(({ title, description }) => ({ title, description }))}
              className="md:grid-cols-1"
            />
          </div>
        </div>
      </section>

      {/* Past trips */}
      {past.length > 0 && (
        <section className="bg-surface py-24 md:py-32">
          <div className="container-x">
            <Reveal>
              <SectionHeading title="Past trips" intro="Groups we have already taken to Makkah and Madinah. Ask us about the next departure." />
            </Reveal>
          </div>
          <ScrollStrip label="Past trips">
            {past.map((trip) => (
              <div key={trip.slug} className="w-[68vw] max-w-[300px] shrink-0 snap-start">
                <TripCard trip={trip} />
              </div>
            ))}
          </ScrollStrip>
        </section>
      )}

      <CTABand />
      <Footer />
    </div>
  );
}
