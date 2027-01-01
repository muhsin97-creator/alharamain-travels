import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/ui/reveal";
import { VideoTestimonials } from "@/components/video/VideoTestimonials";
import { testimonials, videoTestimonials } from "@/lib/data";

const SITE_URL = "https://alharamaintravels.com.au";

const videoJsonLd = videoTestimonials.map((v) => ({
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: `${v.name}: Umrah with Al-Haramain Travels`,
  description: `${v.name} (${v.role}) on their Umrah trip with Al-Haramain Travels: "${v.quote}"`,
  thumbnailUrl: `${SITE_URL}${v.poster}`,
  contentUrl: `${SITE_URL}${v.src}`,
  uploadDate: "2026-11-15T00:00:00+08:00",
  duration: v.isoDuration,
}));

// Three filmed testimonials, then three written ones set as plain type.
export function Testimonials() {
  return (
    <section id="reviews" className="bg-surface py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <SectionHeading title="Trusted by families across Australia" intro="Filmed with our pilgrims in Makkah on the last day of their trip." className="mb-10 md:mb-14" />
        </Reveal>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }}
        />
        <VideoTestimonials videos={videoTestimonials} />

        <div className="grid gap-x-12 gap-y-10 md:grid-cols-3">
          {testimonials.slice(0, 3).map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <figure>
                <blockquote className="text-[1.25rem] leading-[1.4] tracking-[-0.012em] text-ink">&ldquo;{t.text}&rdquo;</blockquote>
                <figcaption className="mt-4 text-muted-foreground">
                  {t.name.includes(t.location) ? t.name : `${t.name}, ${t.location}`}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
