import Link from "next/link";
import { PostCard } from "@/components/PostCard";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/ui/reveal";
import { getAllPosts } from "@/lib/blog";

// The newest guide large, the next three beside it. Server component (reads the filesystem).
export function BlogPreview() {
  const [lead, ...rest] = getAllPosts().slice(0, 4);
  if (!lead) return null;

  return (
    <section id="blog" className="bg-background py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <SectionHeading title="Guides for your Umrah from Australia" intro="Practical, honest writing from a team that goes every year." />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <PostCard post={lead} variant="lead" />
          </Reveal>
          <div className="grid content-start gap-8">
            {rest.map((post, i) => (
              <Reveal key={post.slug} delay={0.08 + i * 0.06}>
                <PostCard post={post} variant="row" />
              </Reveal>
            ))}
            <Button asChild variant="ghost" className="mt-2 w-fit">
              <Link href="/blog">Read all articles</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
