import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { CalendarDays, ChevronRight, Clock, UserRound } from "lucide-react";
import { HeroHeader } from "@/components/header";
import { PostCard } from "@/components/PostCard";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/ui/reveal";
import { Button, buttonVariants } from "@/components/ui/button";
import { UmrahFilm } from "@/components/video/UmrahFilm";
import { tableLabels } from "@/lib/table-labels";
import { umrahFilmJsonLd } from "@/lib/umrah-film";
import { CTABand } from "@/components/sections/CTABand";
import { Footer } from "@/components/sections/Footer";
import {
  SITE_URL,
  formatDate,
  getAllPosts,
  plainDashes,
  getPostBySlug,
  postImage,
  postUrl,
  prepareMarkdown,
  type BlogPost,
} from "@/lib/blog";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: "Post not found" };
  }

  const title = post.metaTitle ?? post.title;
  const description = post.metaDescription ?? post.excerpt;

  return {
    title,
    description,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/blog/${post.slug}`,
      images: [postImage(post)],
      publishedTime: post.date,
      authors: [post.author],
    },
  };
}

function jsonLd(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const image = postImage(post);
  const url = postUrl(post.slug);
  const others = getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(post.title);

  const shareLinks = [
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` },
    { label: "X", href: `https://x.com/intent/post?url=${encodedUrl}&text=${encodedTitle}` },
    { label: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${post.title} ${url}`)}` },
  ];

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription ?? post.excerpt,
    image: [`${SITE_URL}${image}`],
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    articleSection: post.category,
    ...(post.keywords && post.keywords.length > 0 ? { keywords: post.keywords.join(", ") } : {}),
    author: { "@type": "Organization", name: post.author, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: "Al-Haramain Travels",
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo-white.png` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };

  const faqLd =
    post.faq && post.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faq.map((f) => ({
            "@type": "Question",
            name: plainDashes(f.q),
            acceptedAnswer: { "@type": "Answer", text: plainDashes(f.a) },
          })),
        }
      : null;

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };

  // A line reading [[umrah-film]] in the Markdown is where the Ministry's film goes
  const [beforeFilm, afterFilm] = post.content.split(/^\[\[umrah-film\]\]$/m) as [string, string | undefined];

  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(articleLd)} />
      {afterFilm !== undefined && (
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(umrahFilmJsonLd)} />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd)} />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />}

      <HeroHeader />

      {/* Hero: full-bleed photo, dark scrim, white copy */}
      <section className="relative isolate overflow-hidden bg-charcoal text-white">
        <div className="absolute inset-0 -z-10">
          <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
          <div className="scrim-hero absolute inset-0" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#1c1c1c]/70 to-transparent" />
        </div>

        <div className="container-x flex min-h-[30rem] flex-col justify-end pb-14 pt-40 md:min-h-[36rem] md:pb-20">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
              <li className="flex items-center gap-1.5">
                <Link href="/" className="-my-2 inline-block py-2 transition-colors hover:text-primary">
                  Home
                </Link>
                <ChevronRight className="size-3.5 opacity-60" />
              </li>
              <li className="flex items-center gap-1.5">
                <Link href="/blog" className="-my-2 inline-block py-2 transition-colors hover:text-primary">
                  Blog
                </Link>
                <ChevronRight className="size-3.5 opacity-60" />
              </li>
              <li className="max-w-[18rem] truncate text-white sm:max-w-none">{post.title}</li>
            </ol>
          </nav>

          <h1 className="max-w-[19em] text-[clamp(2.1rem,4.6vw,3.7rem)] font-semibold leading-[1.05] tracking-[-0.038em] text-white">
            {post.title}
          </h1>

          <p className="mt-6 text-white/80">
            {post.category}, by {post.author}, <time dateTime={post.date}>{formatDate(post.date)}</time>, {post.readTime}
          </p>
        </div>
      </section>

      {/* Article */}
      <section className="bg-background py-20 md:py-28">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <article>
              <div className="prose-ah">
                <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[tableLabels]}>{prepareMarkdown(beforeFilm)}</ReactMarkdown>
              </div>
              {afterFilm !== undefined && (
                <>
                  <UmrahFilm stacked poster="/gallery/kaaba.jpg" posterFocus="50% 67%" className="my-10" />
                  <div className="prose-ah">
                    <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[tableLabels]}>{prepareMarkdown(afterFilm)}</ReactMarkdown>
                  </div>
                </>
              )}
              {post.faq && post.faq.length > 0 && (
                <section aria-labelledby="faq-heading" className="prose-ah">
                  <h2 id="faq-heading">Frequently asked questions</h2>
                  {post.faq.map((f) => (
                    <div key={f.q}>
                      <h3>{plainDashes(f.q)}</h3>
                      <p>{plainDashes(f.a)}</p>
                    </div>
                  ))}
                </section>
              )}
            </article>

            <div className="mt-14 flex flex-col gap-5 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-medium text-muted-foreground">Share</span>
                {shareLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Share on ${link.label}`}
                    className={buttonVariants({ variant: "ghost", size: "sm" })}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <Button asChild variant="ghost" className="sm:shrink-0">
                <Link href="/blog">Read all articles</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Keep reading */}
      {others.length > 0 && (
        <section className="bg-surface py-24 md:py-32">
          <div className="container-x">
            <SectionHeading title="Keep reading" intro="More guides from our team." />
            <div className="grid gap-x-6 gap-y-12 md:grid-cols-3">
              {others.map((other, i) => (
                <Reveal key={other.slug} delay={i * 0.06}>
                  <PostCard post={other} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABand />
      <Footer />
    </div>
  );
}
