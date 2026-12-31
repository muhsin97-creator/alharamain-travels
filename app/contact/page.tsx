"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { EnquireAside } from "@/components/EnquireAside";
import { FAQ } from "@/components/sections/FAQ";
import { HeroHeader } from "@/components/header";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { Footer } from "@/components/sections/Footer";
import { Button } from "@/components/ui/button";
import { SuccessTick } from "@/components/ui/success-tick";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { Reveal } from "@/components/ui/reveal";
import { useContactForm } from "@/lib/useContactForm";
import { contactInfo, generalFaqs, umrahTrips } from "@/lib/data";

const availableTrips = umrahTrips.filter((trip) => !trip.expired);

const interestOptions = [
  ...availableTrips.map((trip) => trip.name),
  "Umrah Companion (private trip)",
  "Custom package",
  "General enquiry",
];

const socialLinks = [
  { label: "Instagram", href: contactInfo.socials.instagram },
  { label: "Facebook", href: contactInfo.socials.facebook },
  { label: "TikTok", href: contactInfo.socials.tiktok },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: generalFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const emptyForm = { name: "", phone: "", email: "", interest: "", message: "" };

export default function ContactPage() {
  const { isSubmitting, isSuccess, isError, errorMessage, submitForm, reset } = useContactForm();
  const [formData, setFormData] = useState(emptyForm);

  const update = (key: keyof typeof emptyForm) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setFormData((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const ok = await submitForm({
      subject: `Website enquiry: ${formData.interest || "General enquiry"}`,
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      interest: formData.interest,
      message: formData.message,
    }, "Contact page");
    if (ok) setFormData(emptyForm);
  };

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <HeroHeader />

      <PageHeader
        title="Talk to our team"
        description="Tell us which trip you have in mind, or ask us anything about Umrah. We call every enquiry back within one business day."
        image="/gallery/nabawi-sunset.jpg"
        imageAlt="Sunset over the courtyard of Masjid an-Nabawi"
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/contact", label: "Contact" },
        ]}
      />

      <section id="enquire" className="bg-surface py-24 md:py-32">
        <div className="container-x">
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-[60px]">
            <EnquireAside title="Start your journey today" intro="Tell us who is travelling and we will come back with trips, dates and pricing." />

            <Reveal delay={0.1}>
              <div className="rounded-[24px] bg-white p-6 text-charcoal sm:p-9">
                {isSuccess ? (
                  <div role="status" aria-live="polite" className="px-2 py-8 text-center">
                    <SuccessTick className="mb-4" />
                    <h3 className="font-display text-[1.35rem] font-semibold text-ink">
                      Thank you, we have your enquiry
                    </h3>
                    <p className="mx-auto mt-2 max-w-[42ch] text-[0.98rem] leading-relaxed text-muted-foreground">
                      One of our team will call you back within one business day. If it is urgent,
                      call or WhatsApp us on <span className="whitespace-nowrap">{contactInfo.phone}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={reset}
                      className="mt-6 font-display text-sm font-semibold text-gold-deep underline-offset-4 hover:underline"
                    >
                      Send another enquiry
                    </button>
                  </div>
                ) : (
                  <>
                    <h3 className="font-display text-[1.35rem] font-semibold text-ink">
                      Tell us about your trip
                    </h3>
                    <p className="mt-1.5 text-[0.94rem] text-muted-foreground">
                      All fields with * are required
                    </p>

                    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Full name" htmlFor="name" required>
                          <Input
                            id="name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            required
                            value={formData.name}
                            onChange={update("name")}
                          />
                        </Field>
                        <Field label="Phone" htmlFor="phone" required>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            inputMode="tel"
                            required
                            value={formData.phone}
                            onChange={update("phone")}
                          />
                        </Field>
                      </div>

                      <Field label="Email" htmlFor="email" required>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          inputMode="email"
                          required
                          value={formData.email}
                          onChange={update("email")}
                        />
                      </Field>

                      <Field
                        label="What are you interested in?"
                        htmlFor="interest"
                        hint="Choose a trip, or tell us you are after something private or custom."
                      >
                        <Select
                          id="interest"
                          name="interest"
                          value={formData.interest}
                          onChange={update("interest")}
                        >
                          <option value="">Select an option</option>
                          {interestOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </Select>
                      </Field>

                      <Field label="Message" htmlFor="message">
                        <Textarea
                          id="message"
                          name="message"
                          rows={4}
                          value={formData.message}
                          onChange={update("message")}
                        />
                      </Field>

                      {isError && (
                        <p role="alert" className="text-center text-[0.85rem] text-destructive">
                          {errorMessage || "Something went wrong. Please try again, or call us directly."}
                        </p>
                      )}

                      <Button
                        type="submit"
                        size="lg"
                        disabled={isSubmitting}
                        aria-busy={isSubmitting}
                        className="mt-1.5 w-full"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="size-5 animate-spin" aria-hidden="true" />
                            Sending
                          </>
                        ) : (
                          "Submit enquiry"
                        )}
                      </Button>
                      <p className="pt-1 text-center text-[0.8rem] text-muted-foreground">
                        By submitting, you agree to be contacted by Al Haramain Travels about your
                        enquiry, and to receive our Umrah updates and newsletter. Unsubscribe any time.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Offices, hours and socials */}
      <section className="bg-background pt-24 md:pt-32">
        <div className="container-x">
          <SectionHeading title="Call, message or visit" intro="We are in Melbourne and Sydney, and happy to talk before you commit to anything." />
          <Reveal>
            <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {contactInfo.addresses.map((address) => (
                <div key={address.state}>
                  <dt className="text-[1.2rem] font-semibold tracking-[-0.02em] text-ink">{address.state} office</dt>
                  <dd className="mt-1.5 text-muted-foreground">{address.location}</dd>
                </div>
              ))}
              <div>
                <dt className="text-[1.2rem] font-semibold tracking-[-0.02em] text-ink">Opening hours</dt>
                <dd className="mt-1.5 text-muted-foreground">
                  {contactInfo.hours}
                  <a href={contactInfo.phoneHref} className="mt-1 block w-fit text-ink transition-colors hover:text-gold-deep">
                    {contactInfo.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[1.2rem] font-semibold tracking-[-0.02em] text-ink">Follow our trips</dt>
                <dd className="mt-1.5 grid justify-items-start gap-1">
                  {socialLinks.map((social) => (
                    <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-gold-deep">
                      {social.label}
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      <FAQ />

      <Footer />
    </div>
  );
}
