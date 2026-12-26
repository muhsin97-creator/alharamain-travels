import Image from "next/image";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/ui/reveal";
import { ScrollStrip } from "@/components/ui/scroll-strip";
import { galleryImages } from "@/lib/data";
import { cn } from "@/lib/utils";

// Archways and windows alternate along the strip
const shapes = ["arch aspect-[3/4]", "rounded-2xl aspect-[4/3]", "arch aspect-[3/4]", "rounded-2xl aspect-square"];

export function Gallery() {
  return (
    <section className="bg-background py-24 md:py-32">
      <Reveal className="container-x">
        <SectionHeading
          title="Glimpses of the Haramain"
          intro="Makkah and Madinah in the quiet moments between prayers."
        />
      </Reveal>

      <Reveal delay={0.1}>
        <ScrollStrip label="Photo gallery">
          {galleryImages.map((image, i) => (
            <figure
              key={image.src}
              className={cn(
                "group relative h-[20rem] shrink-0 snap-start overflow-hidden bg-surface md:h-[27rem]",
                shapes[i % shapes.length]
              )}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 70vw, 30vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
            </figure>
          ))}
        </ScrollStrip>
      </Reveal>
    </section>
  );
}
