import { Accordion, AccordionItem } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/ui/reveal";
import { generalFaqs } from "@/lib/data";

// Heading holds on the left while the answers open on the right. Used on the home and contact pages.
export function FAQ() {
  return (
    <section id="faq" className="bg-background py-24 md:py-32">
      <div className="container-x grid gap-4 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading title="Frequently asked questions" intro="Anything else, just ask us." className="mb-8 lg:max-w-[9em]" />
        </Reveal>
        <Reveal delay={0.08}>
          <Accordion>
            {generalFaqs.map((faq) => (
              <AccordionItem key={faq.question} title={faq.question}>
                {faq.answer}
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
