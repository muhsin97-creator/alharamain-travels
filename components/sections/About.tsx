import Image from "next/image";
import Link from "next/link";
import { Points } from "@/components/Points";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { aboutContent, journeySteps } from "@/lib/data";

// Who we are beside one tall archway, then the four steps from enquiry to Makkah.
export function About() {
  return (
    <section id="about" className="bg-background py-24 md:py-32">
      <div className="container-x">
        <div className="grid items-end gap-12 md:grid-cols-[1fr_0.72fr] md:gap-16 lg:gap-24">
          <Reveal>
            <SectionHeading
              title="It began with two friends"
              intro="And a deep-rooted passion for helping Australian Muslims reach Makkah and Madinah."
              className="mb-7 md:mb-8"
            />
            <p className="max-w-[56ch] text-[1.08rem] text-muted-foreground">{aboutContent.paragraphs[1]}</p>
            <Button asChild variant="ghost" className="mt-8">
              <Link href="/about">Read our story</Link>
            </Button>
          </Reveal>

          <Reveal delay={0.1} y={44} className="group">
            <div className="arch relative aspect-[4/5]">
              <Image
                src="/trips/ytb-kaaba-pilgrims.jpg"
                alt="Our pilgrims before the Kaaba, Masjid al-Haram"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover object-[50%_72%] transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
            </div>
          </Reveal>
        </div>

        <h3 className="mb-9 mt-20 text-[1.5rem] font-semibold text-ink md:mt-28">From your first message to Makkah</h3>
        <Points items={journeySteps} ordered />
      </div>
    </section>
  );
}
