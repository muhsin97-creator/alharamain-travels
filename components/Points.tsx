import { Reveal } from "@/components/ui/reveal";
import { cn, sentenceCase } from "@/lib/utils";

interface PointsProps {
  items: { title: string; description: string }[];
  /** True when the order matters, such as booking steps. */
  ordered?: boolean;
  className?: string;
}

// Short facts set as type, without boxes or icons: the title in black runs into its line in grey.
export function Points({ items, ordered = false, className }: PointsProps) {
  const List = ordered ? "ol" : "ul";
  return (
    <Reveal>
      <List className={cn("grid gap-x-14 gap-y-9 md:grid-cols-2", className)}>
        {items.map((item, i) => (
          <li key={item.title} className={cn("text-[1.16rem] leading-[1.45] text-muted-foreground", ordered && "flex gap-5")}>
            {ordered && <span className="w-4 shrink-0 font-semibold tabular-nums text-gold-deep">{i + 1}</span>}
            <div>
              <h3 className="inline font-semibold tracking-[-0.015em] text-ink">{sentenceCase(item.title)}.</h3>{" "}
              <p className="inline">{item.description}</p>
            </div>
          </li>
        ))}
      </List>
    </Reveal>
  );
}
