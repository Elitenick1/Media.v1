import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/lib/site";

export const metadata: Metadata = {
  title: "For creatives",
  description: `Join the ${brand.name} creative bench—video, photo, motion, and strategy for college athletics.`,
};

export default function CreativesPage() {
  return (
    <>
      <div className="border-b border-line bg-pitch/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl text-paper sm:text-5xl">For creatives</h1>
          <p className="mt-4 max-w-2xl text-lg text-mist">
            We’re building a bench of editors, shooters, motion designers, and strategists who
            actually scroll the apps they post to. If you’re tired of being passed over for gigs
            because someone older “has the relationship,” we want to see your work.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl text-paper">What we look for</h2>
        <ul className="mt-6 space-y-3 text-mist">
          <li className="flex gap-3">
            <span className="text-gold">▸</span>
            Portfolio links that show platform-native thinking—not only long reels.
          </li>
          <li className="flex gap-3">
            <span className="text-gold">▸</span>
            Professionalism on game day: punctual, coachable, respectful of athletes and staff.
          </li>
          <li className="flex gap-3">
            <span className="text-gold">▸</span>
            Willingness to follow school and conference guidelines without drama.
          </li>
        </ul>

        <div className="mt-12 rounded-2xl border border-line bg-panel/70 p-8 shadow-sm shadow-black/20">
          <p className="text-paper">
            Tell us what you do, where you’re based, and link your best three pieces.
          </p>
          <Link
            href="/contact?role=creative"
            className="mt-6 inline-flex rounded-full border border-line bg-panel px-8 py-3 text-sm font-semibold text-paper transition hover:border-gold/50 hover:bg-pitch focus-visible:focus-ring"
          >
            Apply to the bench
          </Link>
        </div>
      </div>
    </>
  );
}
