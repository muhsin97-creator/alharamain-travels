import type { Metadata } from "next";
import { HeroHeader } from "@/components/header";
import { PageHeader } from "@/components/PageHeader";
import { PostCard } from "@/components/PostCard";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/ui/reveal";
import { CTABand } from "@/components/sections/CTABand";
import { Footer } from "@/components/sections/Footer";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Umrah Guides & Travel Tips",
  description:
    "Umrah preparation guides, the virtues of Umrah in Ramadan and first-timer travel tips from the Al-Haramain Travels team, written for pilgrims travelling from Australia.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getAllPosts();
  const newest = posts.slice(0, 2);
  const rest = posts.slice(2);

  return (
    <div className="min-h-screen bg-background">
      <HeroHeader />

      <PageHeader
        title="Guides for a better Umrah"
        description="Preparation, reminders and travel tips from our team, for pilgrims travelling from Australia."
        image="/gallery/nabawi-canopy-detail.jpg"
        imageAlt="The great canopies of Masjid an-Nabawi"
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/blog", label: "Blog" },
        ]}
      />

      <section className="bg-background py-24 md:py-32">
        <div className="container-x">
          <Reveal>
            <SectionHeading title="Read before you travel" intro="Everything we wish every pilgrim knew, from visas and packing to the rites." />
          </Reveal>

          {newest.length > 0 && (
            <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
              {newest.map((post, i) => (
                <Reveal key={post.slug} delay={i * 0.08} className={i ? "lg:self-end" : undefined}>
                  <PostCard post={post} variant={i ? "card" : "lead"} as="h2" priority={i === 0} />
                </Reveal>
              ))}
            </div>
          )}

          {rest.length > 0 && (
            <div className="mt-16 grid gap-x-16 gap-y-9 md:mt-24 lg:grid-cols-2">
              {rest.map((post, i) => (
                <Reveal key={post.slug} delay={(i % 2) * 0.06}>
                  <PostCard post={post} variant="row" />
                </Reveal>
              ))}
            </div>
          )}

          {posts.length === 0 && (
            <p className="max-w-[56ch] text-[1.06rem] text-muted-foreground">
              Our first guides are on the way. In the meantime, our team is happy to answer any
              question about preparing for Umrah.
            </p>
          )}
        </div>
      </section>

      <CTABand />
      <Footer />
    </div>
  );
}
