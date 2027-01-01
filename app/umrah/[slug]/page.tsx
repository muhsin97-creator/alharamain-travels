import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Check,
  ChevronRight,
  Clock,
  Mail,
  Minus,
  Phone,
} from "lucide-react";
import { HeroHeader } from "@/components/header";
import { Footer } from "@/components/sections/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { TripCard } from "@/components/TripCard";
import { EnquiryForm } from "@/components/EnquiryForm";
import { TripGallery } from "@/components/TripGallery";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Accordion, AccordionItem } from "@/components/ui/accordion";
import { umrahTrips, contactInfo, type UmrahTrip } from "@/lib/data";
// Shared trip copy still contains dashes; the design system forbids them in visible text.
import { plainDashes } from "@/lib/blog";
import { cn, sentenceCase } from "@/lib/utils";

import { SITE_URL } from "@/lib/site";
const FALLBACK_IMAGE = "/gallery/kaaba.jpg";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return umrahTrips.map((trip) => ({ slug: trip.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const trip = umrahTrips.find((t) => t.slug === slug);

  if (!trip) {
    return { title: "Trip not found" };
  }

  const image = trip.image ?? FALLBACK_IMAGE;
  return {
    title: trip.name,
    description: trip.metaDescription ?? trip.description,
    alternates: { canonical: `/umrah/${trip.slug}` },
    openGraph: {
      title: trip.name,
      description: trip.description,
      url: `/umrah/${trip.slug}`,
      images: [image],
      type: "website",
    },
  };
}

function statusFor(trip: UmrahTrip) {
  if (trip.expired) return { label: "Past trip", active: false, interest: false };
  if (trip.price.toLowerCase().includes("interest")) {
    return { label: "Register your interest", active: true, interest: true };
  }
  return { label: "Now booking", active: true, interest: false };
}

function gridColsFor(count: number) {
  if (count <= 1) return "max-w-md";
  if (count === 2) return "sm:grid-cols-2 lg:max-w-[760px]";
  return "md:grid-cols-2 lg:grid-cols-3";
}

function jsonLd(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

export default async function TripDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const trip = umrahTrips.find((t) => t.slug === slug);

  if (!trip) {
    notFound();
  }

  const image = trip.image ?? FALLBACK_IMAGE;
  const url = `${SITE_URL}/umrah/${trip.slug}`;
  const status = statusFor(trip);
  const hasPrice =
    status.active && !status.interest && Number.isFinite(trip.priceNum) && trip.priceNum > 0;

  const paragraphs = plainDashes(trip.longDescription)
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const highlights = trip.highlights.map((h) => {
    const [title, ...rest] = plainDashes(h).split(" - ");
    return { title, text: rest.join(" - ") };
  });

  const facts = [
    ...(trip.dates ? [{ label: "Dates", value: trip.dates }] : []),
    { label: "Duration", value: trip.duration },
    { label: "Group size", value: trip.capacity },
    { label: "Age", value: trip.ageRestriction },
    { label: "Language", value: trip.languages.join(", ") },
  ];

  // Extra rows for the booking panel when a trip has confirmed details
  const bookingRows = [
    ...(trip.deposit ? [{ label: "Deposit", value: trip.deposit }] : []),
    ...(trip.landPrice ? [{ label: "Land package", value: `${trip.landPrice} / person` }] : []),
    ...(trip.hotels
      ? [
          { label: "Makkah hotel", value: trip.hotels.makkah },
          { label: "Madinah hotel", value: trip.hotels.madinah },
        ]
      : []),
  ];

  const moreTrips = umrahTrips.filter((t) => t.slug !== trip.slug && !t.expired).slice(0, 3);

  const priceLabel = hasPrice ? "From" : status.interest ? "Pricing" : "Status";
  const priceValue = hasPrice
    ? trip.price.replace("From ", "")
    : status.interest
      ? "Being finalised"
      : "Past trip";

  const tripLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: trip.name,
    description: trip.description,
    image: `${SITE_URL}${image}`,
    url,
    touristType: trip.subtitle,
    provider: {
      "@type": "TravelAgency",
      name: "Al-Haramain Travels",
      url: SITE_URL,
      telephone: contactInfo.phone,
      email: contactInfo.email,
    },
    ...(hasPrice
      ? {
          offers: {
            "@type": "Offer",
            price: trip.priceNum,
            priceCurrency: "AUD",
            availability: "https://schema.org/InStock",
            url,
          },
        }
      : {}),
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Umrah Trips", item: `${SITE_URL}/services/umrah` },
      { "@type": "ListItem", position: 3, name: trip.name, item: url },
    ],
  };

  const faqLd =
    trip.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: trip.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }
      : null;

  const sectionTitle = "text-[1.7rem] font-semibold tracking-[-0.03em] text-ink md:text-[2.1rem]";

  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(tripLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd)} />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />}

      <HeroHeader />

      {/* Hero: full-bleed photo, dark scrim, white copy */}
      <section className="relative isolate overflow-hidden bg-charcoal text-white">
        <div className="absolute inset-0 -z-10">
          <Image src={image} alt={trip.name} fill priority sizes="100vw" className="object-cover" />
          <div className="scrim-hero absolute inset-0" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#1c1c1c]/70 to-transparent" />
        </div>

        <div className="container-x flex min-h-[32rem] flex-col justify-end pb-14 pt-40 md:min-h-[38rem] md:pb-20 lg:min-h-[42rem]">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
              <li className="flex items-center gap-1.5">
                <Link href="/" className="-my-2 inline-block py-2 transition-colors hover:text-primary">
                  Home
                </Link>
                <ChevronRight className="size-3.5 opacity-60" />
              </li>
              <li className="flex items-center gap-1.5">
                <Link href="/services/umrah" className="-my-2 inline-block py-2 transition-colors hover:text-primary">
                  Umrah Trips
                </Link>
                <ChevronRight className="size-3.5 opacity-60" />
              </li>
              <li className="text-white">{trip.name}</li>
            </ol>
          </nav>

          <h1 className="max-w-[14em] text-[clamp(2.5rem,6vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.042em] text-white">
            {trip.name}
          </h1>
          <p className="mt-6 max-w-[58ch] text-[1.08rem] leading-relaxed text-white/85 md:text-[1.2rem]">
            {plainDashes(trip.description)}
          </p>
          <p className="mt-6 font-semibold text-white">
            {[sentenceCase(trip.subtitle), trip.dates, trip.duration.toLowerCase().replace(/days (?=\d)/, "days, "), trip.capacity.toLowerCase()]
              .filter(Boolean)
              .join(", ")}
          </p>
        </div>
      </section>

      {/* Body */}
      <section className="bg-background py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="divide-y divide-border lg:col-span-8">
            {/* About */}
            <Reveal className="pb-12">
              <h2 className={sectionTitle}>What to expect</h2>
              <div className="mt-6 space-y-5">
                {paragraphs.map((paragraph, i) => (
                  <p
                    key={i}
                    className="max-w-[65ch] text-base leading-relaxed text-muted-foreground md:text-[1.06rem]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            {/* Highlights */}
            {highlights.length > 0 && (
              <Reveal className="py-12">
                <h2 className={sectionTitle}>Why this trip</h2>
                <ul className="mt-8 grid gap-x-12 gap-y-7 sm:grid-cols-2">
                  {highlights.map((item) => (
                    <li key={item.title} className="text-[1.08rem] leading-[1.5] text-muted-foreground">
                      <h3 className="inline font-semibold tracking-[-0.012em] text-ink">
                        {item.title}
                        {item.text && !/[.?!]$/.test(item.title) && "."}
                      </h3>{" "}
                      {item.text && <p className="inline">{item.text}</p>}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

            {/* Included / not included */}
            <Reveal className="py-12">
              <div className="grid gap-10 sm:grid-cols-2">
                <div>
                  <h2 className={sectionTitle}>What&apos;s included</h2>
                  <ul className="mt-6 space-y-3">
                    {trip.included.map((item) => (
                      <li key={item} className="flex gap-3 text-[0.98rem] text-muted-foreground">
                        <Check className="mt-1 size-[18px] shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h2 className={sectionTitle}>Not included</h2>
                  <ul className="mt-6 space-y-3">
                    {trip.excluded.map((item) => (
                      <li key={item} className="flex gap-3 text-[0.98rem] text-muted-foreground">
                        <Minus className="mt-1 size-[18px] shrink-0 text-muted-foreground/60" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            {/* FAQs */}
            {trip.faqs.length > 0 && (
              <Reveal className="py-12">
                <h2 className={sectionTitle}>Questions</h2>
                <Accordion className="mt-6">
                  {trip.faqs.map((faq) => (
                    <AccordionItem key={faq.question} title={faq.question}>
                      {faq.answer}
                    </AccordionItem>
                  ))}
                </Accordion>
              </Reveal>
            )}

            <TripGallery slug={trip.slug} className="pt-12" />
          </div>

          {/* Booking panel */}
          <aside className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-28" delay={0.1}>
              <div className="rounded-[24px] bg-surface p-7">
                <p className="text-[0.95rem] text-muted-foreground">{priceLabel}</p>
                <p className="mt-1 font-display text-[1.7rem] font-semibold leading-tight tracking-[-0.03em] text-ink">
                  {priceValue}
                  {hasPrice && (
                    <span className="ml-1.5 text-[0.85rem] font-medium text-muted-foreground">
                      / person
                    </span>
                  )}
                </p>
                {status.interest && (
                  <p className="mt-2 text-sm text-muted-foreground">
                    Dates and pricing are being finalised. Register and we will contact you first.
                  </p>
                )}
                {!status.active && (
                  <p className="mt-2 text-sm text-muted-foreground">
                    This group has already travelled. Ask us about the next departure.
                  </p>
                )}

                <dl className="mt-6 divide-y divide-border border-y border-border text-sm">
                  {[...facts, ...bookingRows].map(({ label, value }) => (
                    <div key={label} className="flex items-center justify-between gap-4 py-3">
                      <dt className="text-muted-foreground">{label}</dt>
                      <dd className="text-right font-medium text-ink">{value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex flex-col gap-3">
                  <Button asChild size="lg" className="w-full">
                    {status.active ? (
                      <a href="#enquiry">Enquire now</a>
                    ) : (
                      <Link href="/contact">Enquire now</Link>
                    )}
                  </Button>
                  <Button asChild size="lg" variant="ghost" className="w-full">
                    <a href={contactInfo.socials.whatsapp} target="_blank" rel="noopener noreferrer">
                      WhatsApp us
                    </a>
                  </Button>
                </div>

                {status.active && (
                  <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                    {trip.deposit
                      ? `Secure your place with a ${trip.deposit} deposit and settle the balance in instalments. The full amount is due four weeks before departure.`
                      : "Pay a deposit and settle the balance in instalments. The full amount is due four weeks before departure."}
                  </p>
                )}

                <ul className="mt-5 text-sm text-muted-foreground">
                  <li>
                    <a
                      href={contactInfo.phoneHref}
                      className="flex items-center gap-3 py-2 transition-colors hover:text-gold-deep"
                    >
                      <Phone className="size-4 shrink-0 text-primary" />
                      {contactInfo.phone}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="flex items-center gap-3 break-all py-2 transition-colors hover:text-gold-deep"
                    >
                      <Mail className="size-4 shrink-0 text-primary" />
                      {contactInfo.email}
                    </a>
                  </li>
                  <li className="flex items-center gap-3 py-2">
                    <Clock className="size-4 shrink-0 text-primary" />
                    {contactInfo.hours}
                  </li>
                </ul>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {status.active && <EnquiryForm tripName={trip.name} subject={`Enquiry: ${trip.name}`} />}

      {/* More trips */}
      {moreTrips.length > 0 && (
        <section className="bg-background py-24 md:py-32">
          <div className="container-x">
            <SectionHeading title="More trips" intro="Other departures now open for interest." />
            <div className={cn("grid gap-x-5 gap-y-14", gridColsFor(moreTrips.length))}>
              {moreTrips.map((t, i) => (
                <Reveal key={t.slug} delay={i * 0.1} y={44}>
                  <TripCard trip={t} />
                </Reveal>
              ))}
            </div>
            <Button asChild variant="ghost" className="mt-14">
              <Link href="/services/umrah">View all trips</Link>
            </Button>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
