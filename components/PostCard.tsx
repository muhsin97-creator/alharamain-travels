import Image from "next/image";
import Link from "next/link";
import { formatDate, postImage, type BlogPost } from "@/lib/blog";
import { cn } from "@/lib/utils";

export function PostMeta({ post, className }: { post: BlogPost; className?: string }) {
  return (
    <p className={cn("text-[0.92rem] text-muted-foreground", className)}>
      {post.category}, <time dateTime={post.date}>{formatDate(post.date)}</time>, {post.readTime}
    </p>
  );
}

interface PostCardProps {
  post: BlogPost;
  /** "lead" is the large one, "row" a small photo beside the title. */
  variant?: "card" | "lead" | "row";
  as?: "h2" | "h3";
  priority?: boolean;
}

// A guide: photo, title, one line of detail. Shared by the home page, the blog and "keep reading".
export function PostCard({ post, variant = "card", as: Tag = "h3", priority }: PostCardProps) {
  const href = `/blog/${post.slug}`;
  const row = variant === "row";
  const lead = variant === "lead";
  return (
    <article className={cn("group", row && "grid grid-cols-[112px_1fr] items-center gap-5 sm:grid-cols-[168px_1fr] sm:gap-7")}>
      <Link
        href={href}
        aria-hidden="true"
        tabIndex={-1}
        className={cn("relative block overflow-hidden rounded-2xl bg-surface", row ? "aspect-square sm:aspect-[4/3]" : lead ? "aspect-[4/3]" : "aspect-[3/2]")}
      >
        <Image
          src={postImage(post)}
          alt={post.title}
          fill
          priority={priority}
          sizes={row ? "168px" : lead ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
          className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
      </Link>
      <div>
        <Tag className={cn("font-semibold text-ink", row ? "text-[1.1rem] leading-snug sm:text-[1.25rem]" : lead ? "mt-6 text-[1.7rem] md:text-[2rem]" : "mt-5 text-[1.3rem] leading-snug")}>
          <Link href={href} className="transition-colors hover:text-gold-deep">
            {post.title}
          </Link>
        </Tag>
        {!row && (
          <p className={cn("mt-2.5 text-muted-foreground", lead ? "max-w-[52ch] text-[1.06rem]" : "line-clamp-2")}>{post.excerpt}</p>
        )}
        <PostMeta post={post} className={row ? "mt-2" : "mt-3.5"} />
      </div>
    </article>
  );
}
