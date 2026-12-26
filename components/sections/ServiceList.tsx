'use client'

import Image from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils'

interface ServiceListProps {
  items: { title: string; description: string; image: string }[]
}

// Six services as large type. Pointing at one (or tapping it) changes the view through the archway.
export function ServiceList({ items }: ServiceListProps) {
  const [active, setActive] = useState(0)

  return (
    <div className="grid gap-10 md:grid-cols-[0.82fr_1fr] md:gap-16 lg:gap-24">
      <div className="arch relative aspect-[4/5] w-[78%] max-w-[420px] self-start bg-border md:sticky md:top-28 md:w-full md:max-w-none">
        {items.map((item, i) => (
          <Image
            key={item.image}
            src={item.image}
            alt=""
            fill
            sizes="(max-width: 768px) 78vw, 42vw"
            className={cn(
              'object-cover transition-[opacity,scale] duration-700 ease-out',
              i === active ? 'scale-100 opacity-100' : 'scale-[1.06] opacity-0'
            )}
          />
        ))}
      </div>

      <ul className="self-center">
        {items.map((item, i) => (
          <li
            key={item.title}
            onPointerEnter={() => setActive(i)}
            onClick={() => setActive(i)}
            className="border-b border-border py-6 first:pt-0 last:border-0 md:py-7"
          >
            <h3
              className={cn(
                'text-[1.5rem] font-semibold leading-tight transition-colors duration-300 md:text-[1.9rem]',
                i === active ? 'text-ink' : 'text-ink md:text-soft'
              )}
            >
              {item.title}
            </h3>
            <p className="mt-1.5 max-w-[40ch] text-[1.02rem] text-muted-foreground">{item.description}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
