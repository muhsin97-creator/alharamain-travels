import Image from "next/image";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/ui/reveal";
import { tripPhotos } from "@/lib/data";
import { cn } from "@/lib/utils";

interface TripGalleryProps {
  slug: string;
  className?: string;
}

// Real photos from past trips. The first tile anchors the grid at 2x2; the rest fill around it.
export function TripGallery({ slug, className }: TripGalleryProps) {
  // Five at most, so the grid always closes without a gap.
  const photos = tripPhotos[slug]?.slice(0, 5);
  if (!photos || photos.length === 0) return null;

  return (
    <div className={className}>
      <SectionHeading
        title="Moments from the journey"
        intro="Photos taken by our own groups."
        className="mb-8 text-[1.7rem] md:mb-10 md:text-[2.1rem]"
      />

      <Reveal className="grid auto-rows-[160px] grid-cols-2 gap-3 md:auto-rows-[200px] md:grid-cols-4 md:gap-4">
        {photos.map((photo, i) => {
          const lead = i === 0;
          return (
            <figure
              key={photo.src}
              className={cn(
                "group relative m-0 overflow-hidden rounded-2xl bg-surface",
                lead && "col-span-2 row-span-2",
                photos.length === 4 && i === 3 && "col-span-2"
              )}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={lead ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
                className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
              />
            </figure>
          );
        })}
      </Reveal>
    </div>
  );
}
