import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { brand, recruitingThread, serviceBuckets } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: `Content, growth, partnerships, and measurement for ${brand.name} clients.`,
};

export default function ServicesPage() {
  return (
    <>
      <div className="border-b border-line bg-pitch/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl text-paper sm:text-5xl">Services</h1>
          <p className="mt-4 max-w-2xl text-lg text-mist">
            Everything we do ladders up to one idea:{" "}
            <span className="text-paper/90">{recruitingThread}</span>
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-16 px-4 py-16 sm:px-6 lg:px-8">
        {serviceBuckets.map((bucket, i) => (
          <section
            key={bucket.slug}
            id={bucket.slug}
            className="scroll-mt-28 border-b border-line/60 pb-16 last:border-0 last:pb-0"
          >
            <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:gap-6">
              <span className="font-mono text-xs text-gold">0{i + 1}</span>
              <h2 className="font-display text-3xl text-paper">{bucket.title}</h2>
            </div>
            <p className="mt-4 max-w-3xl text-mist">{bucket.short}</p>
            <ul className="mt-8 space-y-3">
              {bucket.outcomes.map((o) => (
                <li key={o} className="flex gap-3 text-sm text-mist">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />
                  {o}
                </li>
              ))}
            </ul>
          </section>
        ))}

        <p className="text-sm text-mist">
          Not sure where to start?{" "}
          <Link href="/approach" className="font-semibold text-ember hover:underline">
            Read how we work
          </Link>{" "}
          or{" "}
          <Link href="/contact" className="font-semibold text-ember hover:underline">
            book a call
          </Link>
          .
        </p>
      </div>

      <CtaBand />
    </>
  );
}
