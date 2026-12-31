import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { UmrahFilm } from "@/components/video/UmrahFilm";

export function HowToUmrah() {
  return (
    <section id="how-to-perform-umrah" className="bg-surface py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            title="How to perform Umrah, step by step"
            intro="A film by the Saudi Ministry of Hajj and Umrah."
          />
        </Reveal>
        <Reveal>
          <UmrahFilm poster="/trips/ytb-kaaba-pilgrims.jpg" posterFocus="50% 53%" />
        </Reveal>
        <Reveal className="mt-10">
          <Button asChild variant="outline">
            <Link href="/blog/first-time-umrah-tips">Read the written guide</Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
