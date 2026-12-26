import Image from 'next/image'
import Link from 'next/link'
import type { MouseEvent } from 'react'
import { placeHref, placeImage, type Place } from '@/lib/places'
import { cn } from '@/lib/utils'

interface PlaceTileProps {
  place: Place
  className?: string
  sizes: string
  /** Given by the explorer, which opens the place on the spot instead of loading its page. */
  onOpen?: (event: MouseEvent<HTMLAnchorElement>, place: Place) => void
  /** Keep the sentence hidden until the tile is pointed at. */
  quiet?: boolean
}

// One place: its photo, its name and one sentence. The whole tile is the link.
export function PlaceTile({ place, className, sizes, onOpen, quiet = false }: PlaceTileProps) {
  return (
    <Link
      href={placeHref(place)}
      prefetch={false}
      data-place={place.slug}
      onClick={onOpen && ((e) => onOpen(e, place))}
      className={cn(
        'group relative isolate block overflow-hidden rounded-2xl bg-charcoal text-white outline-none transition-[scale] duration-300 focus-visible:ring-[3px] focus-visible:ring-primary focus-visible:ring-offset-2 active:scale-[0.985]',
        className
      )}
    >
      <Image
        src={placeImage(place)}
        alt={place.alt}
        fill
        sizes={sizes}
        style={{ objectPosition: place.focus }}
        className="-z-10 object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
      />
      <span aria-hidden="true" className="scrim-b absolute inset-0 -z-10" />
      <span className="absolute inset-x-0 bottom-0 block p-4 md:p-6">
        <span className={cn('block font-semibold tracking-[-0.025em] text-balance', place.span === 'feature' ? 'text-[1.6rem] md:text-[2.3rem]' : place.span === 'wide' ? 'text-[1.3rem] md:text-[1.6rem]' : 'text-[1.05rem] md:text-[1.25rem]', 'leading-[1.14] md:leading-[1.14]')}>
          {place.name}
        </span>
        <span
          className={cn(
            'text-[0.95rem] leading-snug text-white/85',
            quiet
              ? 'hidden transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:grid md:grid-rows-[1fr] [@media(hover:hover)]:md:grid-rows-[0fr] [@media(hover:hover)]:md:opacity-0 group-hover:md:grid-rows-[1fr] group-hover:md:opacity-100 group-focus-visible:md:grid-rows-[1fr] group-focus-visible:md:opacity-100'
              : 'block'
          )}
        >
          <span className="block min-h-0 max-w-[34ch] overflow-hidden">
            <span className="block pt-1.5">{place.line}</span>
          </span>
        </span>
      </span>
    </Link>
  )
}
