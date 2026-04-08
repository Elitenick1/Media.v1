import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { brand, positioning } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `${brand.name} — ${positioning.oneLiner}`,
};

export default function AboutPage() {
  return (
    <>
      <div className="border-b border-line bg-pitch/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl text-paper sm:text-5xl">About {brand.name}</h1>
          <p className="mt-4 max-w-2xl text-lg text-mist">{positioning.oneLiner}</p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-6 text-mist">
          <h2 className="font-display text-2xl text-paper">The thesis</h2>
          <p className="leading-relaxed">
            Power programs are building media machines inside their athletic departments. Everyone
            else is still asked to cover every sport, every platform, every recruiting cycle—with the
            same small team. That gap shows up in the feed long before it shows up on a balance
            sheet.
          </p>
          <p className="leading-relaxed">
            {brand.name} exists to give those programs access to social-native creatives who are
            often overlooked: younger editors and shooters who live on the apps, plus experienced
            leads who know how to run a set and protect the brand. Our network travels and plugs in
            remotely when the job demands it.
          </p>
          <h2 className="mt-12 font-display text-2xl text-paper">What we believe</h2>
          <ul className="list-none space-y-3 pl-0">
            <li className="flex gap-3 leading-relaxed">
              <span className="text-ember">—</span>
              Creative quality is a recruiting signal. Prospects notice when storytelling matches the
              ambition on the field.
            </li>
            <li className="flex gap-3 leading-relaxed">
              <span className="text-ember">—</span>
              Volume without taste burns trust; taste without volume misses the algorithm. You need
              both.
            </li>
            <li className="flex gap-3 leading-relaxed">
              <span className="text-ember">—</span>
              Athletics can be an asset when the entertainment ecosystem around them is treated like
              serious media—not an afterthought.
            </li>
          </ul>
          <h2 className="mt-12 font-display text-2xl text-paper">Founder story</h2>
          <p className="leading-relaxed">
            Add your photo and bio here when ready—people hire people in this business. A short
            paragraph on why you started {brand.name}, what you’ve seen in local conversations with
            schools and creatives, and what you promise on day one goes a long way with athletic
            directors and CMOs.
          </p>
        </div>
      </div>

      <CtaBand />
    </>
  );
}
