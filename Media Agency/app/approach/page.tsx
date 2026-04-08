import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { brand } from "@/lib/site";

export const metadata: Metadata = {
  title: "Approach",
  description: `How ${brand.name} scopes sprints, retainers, and game-day support for athletic departments.`,
};

const models = [
  {
    title: "Campaign sprint",
    timeline: "2–6 weeks",
    body: "One recruiting moment, postseason push, or partner activation. We align on creative territories, produce a tight batch of hero assets, and hand off platform-native cutdowns.",
    needFromYou: "Goals, key dates, athlete availability windows, brand guidelines, and a single approval path.",
  },
  {
    title: "Monthly content retainer",
    timeline: "Ongoing",
    body: "Always-on social volume: features, practice access, graphics, and reactive edits. Built like an embedded pod with clear SLAs so nothing falls through when the schedule explodes.",
    needFromYou: "Editorial priorities by sport, compliance contacts, and a shared content calendar.",
  },
  {
    title: "Event & game-day coverage",
    timeline: "Per event or season package",
    body: "On-site or hybrid coverage for rivalry weekends, tournaments, and moments that deserve a crew—not just a phone in the stands.",
    needFromYou: "Credentialing details, venue constraints, and distribution deadlines per platform.",
  },
] as const;

export default function ApproachPage() {
  return (
    <>
      <div className="border-b border-line bg-pitch/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl text-paper sm:text-5xl">How we work</h1>
          <p className="mt-4 max-w-2xl text-lg text-mist">
            We scope like operators: clear deliverables, realistic timelines, and one shared
            definition of success. Most partnerships start with a sprint so you can feel the work
            before you scale it.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <ol className="space-y-12">
          {models.map((m, idx) => (
            <li
              key={m.title}
              className="grid gap-6 rounded-2xl border border-line bg-panel/60 p-8 shadow-sm shadow-black/20 md:grid-cols-[1fr_2fr]"
            >
              <div>
                <p className="font-mono text-xs text-gold">Model {idx + 1}</p>
                <h2 className="mt-2 font-display text-2xl text-paper">{m.title}</h2>
                <p className="mt-2 text-sm font-medium text-mist">{m.timeline}</p>
              </div>
              <div>
                <p className="text-mist">{m.body}</p>
                <div className="mt-6 rounded-xl border border-line/80 bg-ink/80 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-paper">
                    What we need from you
                  </p>
                  <p className="mt-2 text-sm text-mist">{m.needFromYou}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <section className="mt-16 border-t border-line pt-16">
          <h2 className="font-display text-2xl text-paper">Compliance & rights</h2>
          <p className="mt-4 max-w-3xl text-mist">
            We follow your school, conference, and platform policies. Athlete likeness, marks, and
            NIL activations move through the channels you designate. For legal interpretations or
            contract language, we defer to your counsel—we focus on execution that stays inside the
            guardrails you set.
          </p>
        </section>
      </div>

      <CtaBand
        headline="Start with a sprint you can judge on the timeline you already have."
        body="Tell us your next non-negotiable date on the calendar—we’ll reverse-engineer a scope."
      />
    </>
  );
}
