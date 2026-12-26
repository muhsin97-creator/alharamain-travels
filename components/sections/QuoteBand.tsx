import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { ParallaxLayer } from "@/components/ui/motion-extras";

// A verse from the Qur'an over one full-width photograph.
export function QuoteBand() {
  return (
    <section className="relative isolate flex min-h-[78dvh] items-end overflow-hidden bg-charcoal text-white">
      <ParallaxLayer>
        <Image src="/gallery/makkah-sunset.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="scrim-hero absolute inset-0" />
      </ParallaxLayer>
      <Reveal className="container-x pb-16 pt-40 md:pb-20">
        <blockquote className="statement max-w-[21em]">
          <p>
            &ldquo;And proclaim to the people the Hajj; they will come to you on foot and on every lean
            camel; they will come from every distant pass.&rdquo;
          </p>
        </blockquote>
        <cite className="mt-6 block not-italic text-white/75">Surah Al-Hajj, 22:27</cite>
      </Reveal>
    </section>
  );
}
