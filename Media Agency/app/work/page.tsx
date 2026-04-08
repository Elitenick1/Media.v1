import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { projects } from "@/lib/projects";
import { brand } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description: `Selected work and project formats from ${brand.name}.`,
};

function ProjectCard({
  title,
  discipline,
  year,
  coverLabel,
  href,
}: (typeof projects)[number]) {
  const Inner = (
    <div className="group relative overflow-hidden rounded-2xl border border-line bg-panel/50 p-6 shadow-sm shadow-black/25 transition hover:border-gold/40 hover:bg-panel/80">
      <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100">
        <div className="h-full w-full bg-[radial-gradient(ellipse_at_top_left,_rgba(95,138,130,0.14),_transparent_55%)]" />
      </div>
      <div className="relative">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold/90">
            {discipline}
          </p>
          {year ? <p className="text-xs text-mist">{year}</p> : null}
        </div>
        <h2 className="mt-4 font-display text-2xl leading-tight text-paper">{title}</h2>
        {coverLabel ? <p className="mt-3 text-sm text-mist">{coverLabel}</p> : null}
        <div className="mt-8 h-24 rounded-xl border border-line/70 bg-ink/60" />
        <p className="mt-4 text-sm font-semibold text-paper">
          View project <span className="text-ember">→</span>
        </p>
      </div>
    </div>
  );

  return href ? (
    <a href={href} target="_blank" rel="noreferrer">
      {Inner}
    </a>
  ) : (
    <div>{Inner}</div>
  );
}

export default function WorkPage() {
  return (
    <>
      <div className="border-b border-line bg-pitch/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold/90">
            Projects
          </p>
          <h1 className="mt-5 max-w-4xl font-display text-5xl font-medium leading-[1.02] tracking-tight text-paper sm:text-6xl">
            Work that looks like the feed.
          </h1>
          <p className="mt-6 max-w-2xl text-mist">
            We only publish what we have permission to share. Start with a sprint and build a body
            of work you can be proud of.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="rounded-full bg-ember px-8 py-3 text-sm font-semibold text-paper shadow-sm shadow-black/25 transition hover:bg-ember/90 focus-visible:focus-ring"
            >
              Book a call
            </Link>
            <Link
              href="/services"
              className="rounded-full border border-line bg-panel/80 px-8 py-3 text-sm font-semibold text-paper backdrop-blur-sm transition hover:border-gold/50 hover:bg-panel focus-visible:focus-ring"
            >
              See services
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={`${p.title}-${p.discipline}`} {...p} />
          ))}
        </div>
      </div>

      <CtaBand headline="Want your next project here?" body="Start with a sprint. We'll ship fast and build proof you can publish." />
    </>
  );
}

