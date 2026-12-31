import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ParallaxLayer } from "@/components/ui/motion-extras";

interface Crumb {
  href: string;
  label: string;
}

interface PageHeaderProps {
  title: React.ReactNode;
  description?: string;
  /** Background photograph (real trip/gallery photo). */
  image?: string;
  imageAlt?: string;
  breadcrumbs?: Crumb[];
  children?: React.ReactNode;
  /** Shorter hero for utility pages. */
  compact?: boolean;
}

// Inner-page hero: full-width photograph with the title set low and large.
export function PageHeader({
  title,
  description,
  image = "/gallery/haram-colonnade.jpg",
  imageAlt = "",
  breadcrumbs,
  children,
  compact = false,
}: PageHeaderProps) {
  return (
    <section className="relative isolate overflow-hidden bg-charcoal text-white">
      <ParallaxLayer strength={8}>
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="scrim-hero absolute inset-0" />
      </ParallaxLayer>

      <div className={`container-x ${compact ? "pb-12 pt-44 md:pb-16 md:pt-56" : "pb-14 pt-52 md:pb-20 md:pt-[19rem]"}`}>
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
              {breadcrumbs.map((crumb, i) => {
                const last = i === breadcrumbs.length - 1;
                return (
                  <li key={crumb.href} className="flex items-center gap-1.5">
                    {last ? (
                      <span className="text-white">{crumb.label}</span>
                    ) : (
                      <Link href={crumb.href} className="-my-2 inline-block py-2 transition-colors hover:text-primary">
                        {crumb.label}
                      </Link>
                    )}
                    {!last && <ChevronRight className="size-3.5 opacity-60" />}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        <h1 className="max-w-[14em] text-[clamp(2.5rem,6vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.042em] text-white">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-[52ch] text-[1.08rem] leading-relaxed text-white/85 md:text-[1.2rem]">
            {description}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
