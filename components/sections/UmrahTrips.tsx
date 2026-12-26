import Link from "next/link";
import { Button } from "@/components/ui/button";
import { TripCard } from "@/components/TripCard";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/ui/reveal";
import { umrahTrips } from "@/lib/data";

// Upcoming trips stand side by side as an arcade; on phones you swipe along it.
export function UmrahTrips() {
  const available = umrahTrips.filter((trip) => !trip.expired);

  return (
    <section id="umrah" className="bg-background pb-24 md:pb-32">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            title="Choose the journey that fits you"
            intro="Flights, visas, hotels near the Haram and experienced Shaykhs, all looked after."
          />
        </Reveal>

        {available.length > 0 ? (
          <div className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-5 md:mx-0 md:pb-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0">
            {available.map((trip, i) => (
              <Reveal key={trip.slug} delay={i * 0.1} y={44} className="w-[76vw] max-w-[330px] shrink-0 snap-start md:w-auto md:max-w-none">
                <TripCard trip={trip} />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="text-lg text-muted-foreground">
            New dates are being finalised. Enquire and we will let you know first.
          </p>
        )}

        <Reveal delay={0.15} className="mt-9 flex flex-col items-start md:mt-14 gap-5 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[46ch] text-muted-foreground">
            Dates and pricing are being finalised. Register your interest and we will send them to you first.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/register">Register your interest</Link>
            </Button>
            <Button asChild variant="ghost">
              <Link href="/services/umrah">View all trips</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
