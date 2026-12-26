import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { ParallaxLayer } from "@/components/ui/motion-extras";
import { contactInfo } from "@/lib/data";

interface CTABandProps {
  title?: string;
  description?: string;
  image?: string;
}

// Closing photo band for inner pages. One intent: enquire.
export function CTABand({
  title = "Start your journey today",
  description = "A calm, helpful conversation about dates and pricing, with no obligation.",
  image = "/gallery/makkah-sunset.jpg",
}: CTABandProps) {
  return (
    <section className="relative isolate overflow-hidden bg-charcoal text-white">
      <ParallaxLayer>
        <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
        <div className="scrim-hero absolute inset-0" />
      </ParallaxLayer>

      <Reveal className="container-x pb-20 pt-44 md:pb-24 md:pt-56">
        <SectionHeading title={title} intro={description} light className="mb-9 md:mb-10" />
        <div className="flex flex-wrap gap-3.5">
          <Button asChild size="lg">
            <Link href="/contact">Enquire now</Link>
          </Button>
          <Button asChild size="lg" variant="outline-light">
            <a href={contactInfo.socials.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp us
            </a>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
