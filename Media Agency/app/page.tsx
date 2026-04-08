import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { getSiteUrl } from "@/lib/env";
import {
  brand,
  positioning,
  recruitingThread,
} from "@/lib/site";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: brand.name,
    description: positioning.oneLiner,
    url: getSiteUrl(),
    serviceType: "Sports marketing and social media production for college athletics",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="relative overflow-hidden bg-ink">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(95,138,130,0.1),_transparent_55%)]" />
        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
          <h1 className="max-w-5xl font-display text-6xl font-medium leading-[0.95] tracking-tight text-paper sm:text-7xl lg:text-8xl">
            <span className="block text-ember/90">Helping our clients</span>
            <span className="block">{positioning.heroHeadline}</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-mist sm:text-xl">
            {positioning.oneLiner}
          </p>
          {recruitingThread.trim() ? (
            <p className="mt-5 max-w-2xl text-sm text-mist">{recruitingThread}</p>
          ) : null}
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="border-t border-line/80 pt-16 sm:pt-20" />
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gold/90">
                What we do
              </p>
              <h2 className="mt-4 font-display text-5xl leading-[1.02] text-paper sm:text-6xl">
                {positioning.heroHeadline}
              </h2>
            </div>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <div className="rounded-2xl border border-line bg-panel/30 p-10">
              <h3 className="font-display text-2xl text-paper">Audience growth</h3>
              <div className="mt-8 grid gap-4">
                <Link
                  href="/services#growth"
                  className="flex items-center justify-between gap-4 border-b border-line/70 py-3 text-mist hover:text-paper"
                >
                  <span>Social</span>
                  <span className="text-ember">→</span>
                </Link>
                <Link
                  href="/services#content"
                  className="flex items-center justify-between gap-4 border-b border-line/70 py-3 text-mist hover:text-paper"
                >
                  <span>Content</span>
                  <span className="text-ember">→</span>
                </Link>
                <Link
                  href="/services#measurement"
                  className="flex items-center justify-between gap-4 border-b border-line/70 py-3 text-mist hover:text-paper"
                >
                  <span>Insights</span>
                  <span className="text-ember">→</span>
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-panel/30 p-10">
              <h3 className="font-display text-2xl text-paper">Revenue growth</h3>
              <div className="mt-8 grid gap-4">
                <Link
                  href="/services#partnerships"
                  className="flex items-center justify-between gap-4 border-b border-line/70 py-3 text-mist hover:text-paper"
                >
                  <span>Sponsorship</span>
                  <span className="text-ember">→</span>
                </Link>
                <Link
                  href="/services#partnerships"
                  className="flex items-center justify-between gap-4 border-b border-line/70 py-3 text-mist hover:text-paper"
                >
                  <span>Activation</span>
                  <span className="text-ember">→</span>
                </Link>
                <Link
                  href="/services#measurement"
                  className="flex items-center justify-between gap-4 border-b border-line/70 py-3 text-mist hover:text-paper"
                >
                  <span>Reporting</span>
                  <span className="text-ember">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 border-y border-line/80 py-14 text-center sm:grid-cols-3">
            <div className="mx-auto max-w-xs">
              <p className="font-display text-5xl font-semibold leading-none text-paper sm:text-6xl">
                1M+
              </p>
              <p className="mt-3 text-sm font-bold tracking-wide text-paper">Views</p>
              <p className="mt-2 text-sm text-mist">Across digital platforms annually</p>
            </div>
            <div className="mx-auto max-w-xs">
              <p className="font-display text-5xl font-semibold leading-none text-paper sm:text-6xl">
                100+
              </p>
              <p className="mt-3 text-sm font-bold tracking-wide text-paper">Projects</p>
              <p className="mt-2 text-sm text-mist">From concept to completion</p>
            </div>
            <div className="mx-auto max-w-xs">
              <p className="font-display text-5xl font-semibold leading-none text-paper sm:text-6xl">
                180%
              </p>
              <p className="mt-3 text-sm font-bold tracking-wide text-paper">Social growth</p>
              <p className="mt-2 text-sm text-mist">Annually</p>
            </div>
          </div>
          <div className="mt-10">
            <Link href="/work" className="text-sm font-semibold text-paper hover:text-ember">
              View work →
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
