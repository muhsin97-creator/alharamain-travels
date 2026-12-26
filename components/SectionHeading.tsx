import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: React.ReactNode;
  /** Finishes the sentence in grey, at the same size. Keep it under about 14 words. */
  intro?: string;
  as?: "h2" | "h3";
  /** True on photographs and dark bands. */
  light?: boolean;
  className?: string;
}

// Opens a section with one large sentence: the heading in black, the rest in grey.
// Never add a small label above it (see DESIGN.md).
export function SectionHeading({ title, intro, as: Tag = "h2", light = false, className }: SectionHeadingProps) {
  const stop = typeof title === "string" && !/[.?!]$/.test(title) ? "." : "";
  return (
    <div className={cn("statement mb-12 max-w-[21em] md:mb-16", light ? "text-white" : "text-ink", className)}>
      <Tag>
        {title}
        {stop}
      </Tag>
      {intro && (
        <>
          {" "}
          <p className={light ? "text-white/65" : "text-soft"}>{intro}</p>
        </>
      )}
    </div>
  );
}
