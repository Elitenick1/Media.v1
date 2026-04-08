import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingEmbed } from "@/components/BookingEmbed";
import { ContactForm } from "@/components/ContactForm";
import { brand, faq } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Book a strategy call or message ${brand.name} — college athletics social and creative.`,
};

function FormFallback() {
  return (
    <div
      className="h-96 animate-pulse rounded-2xl border border-line bg-pitch/80"
      aria-hidden
    />
  );
}

export default function ContactPage() {
  return (
    <>
      <div className="border-b border-line bg-pitch/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl text-paper sm:text-5xl">Contact</h1>
          <p className="mt-4 max-w-2xl text-lg text-mist">
            Book time on the calendar or send a note—we’ll reply with next steps and a sample scope
            outline.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-display text-2xl text-paper">Message {brand.name}</h2>
            <p className="mt-2 text-sm text-mist">
              Athletic departments: include sports, timeline, and what “winning the feed” means for
              your next recruiting window. Creatives: link your portfolio in the message field.
            </p>
            <div className="mt-8">
              <Suspense fallback={<FormFallback />}>
                <ContactForm />
              </Suspense>
            </div>
          </div>
          <div>
            <h2 className="font-display text-2xl text-paper">Book a call</h2>
            <p className="mt-2 text-sm text-mist">30 minutes. No deck required—bring the calendar.</p>
            <div className="mt-8">
              <BookingEmbed />
            </div>
          </div>
        </div>

        <section className="mt-20 border-t border-line pt-16">
          <h2 className="font-display text-2xl text-paper">FAQ</h2>
          <dl className="mt-8 space-y-8">
            {faq.map((item) => (
              <div key={item.q}>
                <dt className="font-semibold text-paper">{item.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-mist">{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}
