import { ScrollStatement } from "@/components/ui/scroll-statement";
import { stats } from "@/lib/data";

const [pilgrims, years, shaykhs, rating] = stats.map((s) => s.number);

// The track record as one sentence.
export function TrustBar() {
  return (
    <section aria-label="Our track record" className="bg-background py-24 md:py-36">
      <div className="container-x">
        <ScrollStatement
          text={`${pilgrims} pilgrims guided. ${years} years of experience. ${shaykhs} Shaykhs. Rated ${rating} stars.`}
          className="max-w-[17em] text-[clamp(2.1rem,5.4vw,4.4rem)] leading-[1.05] tracking-[-0.042em]"
        />
      </div>
    </section>
  );
}
