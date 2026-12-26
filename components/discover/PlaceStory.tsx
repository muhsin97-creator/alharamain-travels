import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { photoCredits } from '@/lib/photo-credits'
import { refHref, stories } from '@/lib/place-stories'
import type { Place } from '@/lib/places'
import { cn } from '@/lib/utils'

function Source({ name }: { name: string }) {
  return (
    <a
      href={refHref(name)}
      target="_blank"
      rel="noopener noreferrer"
      className="whitespace-nowrap text-[0.9em] text-[#8f5f26] underline decoration-[#8f5f26]/35 underline-offset-4 transition-colors hover:decoration-[#8f5f26]"
    >
      {name}
      {name.startsWith('Ibn Majah') && ', graded sahih'}
    </a>
  )
}

export function PhotoCreditLine({ photo }: { photo: string }) {
  const credit = photoCredits[photo]
  if (!credit) return null
  return (
    <>
      <a href={credit.source} target="_blank" rel="noopener noreferrer" className="underline decoration-current/30 underline-offset-2 hover:decoration-current">
        {credit.title}
      </a>{' '}
      by {credit.author},{' '}
      <a href={credit.licenceUrl} target="_blank" rel="license noopener noreferrer" className="underline decoration-current/30 underline-offset-2 hover:decoration-current">
        {credit.licence}
      </a>
    </>
  )
}

// The words for one place. Used on the place's own page and in the sheet that opens over the grid.
export function PlaceStory({ place, className }: { place: Place; className?: string }) {
  const s = stories[place.slug]
  const second = `${place.slug}-2`
  const credits = [place.slug, second].filter((k) => photoCredits[k])

  return (
    <div className={cn('text-[1.08rem] leading-[1.75] text-[#45423d]', className)}>
      <div className="space-y-5">
        {s.story.map((para) => (
          <p key={para.text}>
            {para.text}
            {para.refs?.map((ref, i) => (
              <span key={ref}>
                {i ? ', ' : ' '}
                <Source name={ref} />
              </span>
            ))}
          </p>
        ))}
      </div>

      {s.ayah && (
        <figure className="mt-10 rounded-2xl bg-surface p-6 md:p-9">
          <blockquote>
            <p lang="ar" dir="rtl" className="font-quran text-[1.65rem] leading-[2.35] text-ink md:text-[1.95rem]">
              {s.ayah.ar}
            </p>
            <p className="mt-4 text-ink">{s.ayah.meaning}</p>
          </blockquote>
          <figcaption className="mt-3 text-[0.98rem]">
            {s.ayah.part && 'Part of '}
            <Source name={s.ayah.ref} />
          </figcaption>
        </figure>
      )}

      {s.secondAlt && (
        <div className="relative mt-10 aspect-[3/2] overflow-hidden rounded-2xl bg-border">
          <Image src={`/discover/${second}.webp`} alt={s.secondAlt} fill sizes="(max-width: 768px) 92vw, 44vw" className="object-cover" />
        </div>
      )}

      {s.known && (
        <>
          <h3 className="mt-10 text-[1.3rem] font-semibold text-ink">How we know</h3>
          <p className="mt-2">{s.known}</p>
        </>
      )}

      <h3 className="mt-10 text-[1.3rem] font-semibold text-ink">If you visit</h3>
      <p className="mt-2">{s.visit}</p>
      <p className="mt-5 flex flex-wrap gap-x-7 gap-y-2 font-semibold text-ink">
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.map)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 underline decoration-primary decoration-2 underline-offset-[6px] transition-colors hover:text-[#8f5f26]"
        >
          Find it on the map <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
        {s.link && (
          <a
            href={s.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 underline decoration-primary decoration-2 underline-offset-[6px] transition-colors hover:text-[#8f5f26]"
          >
            {s.link.label} <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        )}
      </p>

      {credits.length > 0 && (
        <p className="mt-10 text-[0.86rem] leading-relaxed text-muted-foreground">
          {credits.length > 1 ? 'Photos: ' : 'Photo: '}
          {credits.map((k, i) => (
            <span key={k}>
              {i > 0 && '; '}
              <PhotoCreditLine photo={k} />
            </span>
          ))}
          . Resized and cropped.
        </p>
      )}
    </div>
  )
}
