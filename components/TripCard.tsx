import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { UmrahTrip } from "@/lib/data";
import { cn, sentenceCase } from "@/lib/utils";

interface TripCardProps {
  trip: UmrahTrip;
  className?: string;
}

const FALLBACK_IMAGE = "/gallery/kaaba.jpg";

// One arch of the arcade: the photo, then plain type. No box, no badge on the photo.
export function TripCard({ trip, className }: TripCardProps) {
  const image = trip.image ?? FALLBACK_IMAGE;
  const href = `/umrah/${trip.slug}`;
  const isInterest = trip.price.toLowerCase().includes("interest");
  const status = trip.expired
    ? "Past trip"
    : trip.dates ?? (isInterest ? null : "Now booking");
  const facts = [
    sentenceCase(trip.subtitle),
    trip.capacity.toLowerCase(),
    trip.duration.toLowerCase().replace(/days (?=\d)/, "days, "),
    trip.ageRestriction.toLowerCase(),
  ];

  return (
    <article className={cn("group flex flex-col", trip.expired && "saturate-[0.6]", className)}>
      <Link href={href} className="arch relative block aspect-[4/5] bg-surface" aria-hidden="true" tabIndex={-1}>
        <Image
          src={image}
          alt={trip.name}
          fill
          sizes="(max-width: 768px) 76vw, 33vw"
          className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
        />
      </Link>

      <h3 className="mt-6 text-[1.55rem] font-semibold text-ink">
        <Link href={href} className="transition-colors hover:text-gold-deep">
          {trip.name}
        </Link>
      </h3>
      <p className="mt-1.5 text-muted-foreground">{facts.join(", ")}</p>
      {status && (
        <p className="mt-1.5 text-ink">
          {status}
          {!isInterest && trip.price && `. ${trip.price} per person`}
        </p>
      )}
      <Button asChild variant="ghost" size="sm" className="mt-5 w-fit">
        <Link href={href} aria-label={`${trip.expired ? "See trip details" : "View this trip"}: ${trip.name}`}>
          {trip.expired ? "See trip details" : "View this trip"}
        </Link>
      </Button>
    </article>
  );
}
