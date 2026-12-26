"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { AlertCircle, Loader2 } from "lucide-react";
import { EnquireAside } from "@/components/EnquireAside";
import { Button } from "@/components/ui/button";
import { SuccessTick } from "@/components/ui/success-tick";
import { Field, Input, Textarea } from "@/components/ui/field";
import { Reveal } from "@/components/ui/reveal";
import { useContactForm } from "@/lib/useContactForm";

interface EnquiryFormProps {
  tripName: string;
  subject?: string;
}

type FormState = {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
};

const emptyForm = (subject: string): FormState => ({
  name: "",
  phone: "",
  email: "",
  subject,
  message: "",
});

// On-page enquiry for a single trip. Posts to Web3Forms through useContactForm.
export function EnquiryForm({ tripName, subject }: EnquiryFormProps) {
  const defaultSubject = subject ?? `Enquiry: ${tripName}`;
  const { isSubmitting, isSuccess, isError, errorMessage, submitForm, reset } = useContactForm();
  const [formData, setFormData] = useState<FormState>(() => emptyForm(defaultSubject));

  const update =
    (key: keyof FormState) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setFormData((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const ok = await submitForm({
      subject: formData.subject,
      trip: tripName,
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      message: formData.message,
      form_type: "Trip Enquiry",
    }, "Trip page");

    if (ok) setFormData(emptyForm(defaultSubject));
  };

  return (
    <section id="enquiry" className="scroll-mt-24 bg-surface py-24 md:py-32">
      <div className="container-x grid items-start gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-[60px]">
        <EnquireAside title="Enquire about this trip" intro={`We will call you back about ${tripName} with dates, pricing and next steps.`} />

        {/* Right: white form card */}
        <Reveal delay={0.1}>
          <div className="rounded-[24px] bg-white p-6 text-charcoal md:p-9">
            {isSuccess ? (
              <div role="status" className="px-2 py-8 text-center">
                <SuccessTick />
                <h3 className="mt-[18px] font-display text-[1.35rem] font-semibold text-ink">
                  Enquiry sent
                </h3>
                <p className="mx-auto mt-2 max-w-md text-[0.98rem] leading-relaxed text-muted-foreground">
                  Thank you for your interest in {tripName}. Our team will be in touch shortly.
                </p>
                <Button type="button" variant="ghost" onClick={reset} className="mt-7">
                  Send another enquiry
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 className="font-display text-[1.35rem] font-semibold text-ink">
                  Tell us about your trip
                </h3>
                <p className="mb-6 mt-1.5 text-[0.94rem] text-muted-foreground">
                  All fields with * are required.
                </p>

                {isError && (
                  <div
                    role="alert"
                    className="mb-4 flex items-start gap-3 rounded-[11px] border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm text-destructive"
                  >
                    <AlertCircle className="mt-0.5 size-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Full name" htmlFor="enquiry-name" required>
                      <Input
                        id="enquiry-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={formData.name}
                        onChange={update("name")}
                      />
                    </Field>
                    <Field label="Mobile" htmlFor="enquiry-phone" required>
                      <Input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={formData.phone}
                        onChange={update("phone")}
                      />
                    </Field>
                  </div>

                  <Field label="Email" htmlFor="enquiry-email" required>
                    <Input
                      id="enquiry-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={update("email")}
                    />
                  </Field>

                  <Field label="Subject" htmlFor="enquiry-subject">
                    <Input
                      id="enquiry-subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={update("subject")}
                    />
                  </Field>

                  <Field
                    label="Message"
                    htmlFor="enquiry-message"
                    hint="Tell us who is travelling, your departure city and any questions you have."
                  >
                    <Textarea
                      id="enquiry-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={update("message")}
                    />
                  </Field>
                </div>

                <Button type="submit" size="lg" disabled={isSubmitting} className="mt-5 w-full">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="size-5 animate-spin" />
                      Sending
                    </>
                  ) : (
                    "Submit enquiry"
                  )}
                </Button>

                <p className="mt-3.5 text-center text-[0.8rem] text-muted-foreground">
                  By submitting, you agree to be contacted by Al Haramain Travels about your
                  enquiry, and to receive our Umrah updates and newsletter. Unsubscribe any time.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
