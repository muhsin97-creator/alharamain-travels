import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/ui/reveal";
import { contactInfo } from "@/lib/data";

const linkClass =
  "w-fit break-all text-[1.15rem] font-semibold tracking-[-0.015em] text-ink underline decoration-primary/50 decoration-2 underline-offset-[6px] transition-colors hover:decoration-primary";

// The words beside every enquiry form: what happens next, and other ways to reach us.
export function EnquireAside({ title, intro }: { title: string; intro: string }) {
  return (
    <Reveal>
      <SectionHeading title={title} intro={intro} className="mb-8 md:mb-10" />
      <p className="max-w-[44ch] text-[1.05rem] text-muted-foreground">
        A real person responds, usually within one business day. Your details stay private, and there is
        nothing to pay to enquire.
      </p>
      <div className="mt-9 flex flex-col gap-4">
        <a href={contactInfo.phoneHref} className={linkClass}>{contactInfo.phone}</a>
        <a href={`mailto:${contactInfo.email}`} className={linkClass}>{contactInfo.email}</a>
        <a href={contactInfo.socials.whatsapp} target="_blank" rel="noopener noreferrer" className={linkClass}>
          Message us on WhatsApp
        </a>
      </div>
    </Reveal>
  );
}
