import Link from "next/link";

type CtaBandProps = {
  headline?: string;
  body?: string;
};

export function CtaBand({
  headline = "Let’s create something exceptional",
  body = "Ready to elevate your brand? Get in touch.",
}: CtaBandProps) {
  return (
    <section className="bg-ink">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="border-t border-line/80 pt-16" />
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl tracking-tight text-paper sm:text-4xl">
              {headline}
            </h2>
            <p className="mt-3 text-mist">{body}</p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 rounded-full bg-ember px-8 py-3 text-center text-sm font-semibold text-paper shadow-sm shadow-black/25 transition hover:bg-ember/90 focus-visible:focus-ring"
          >
            Book a call
          </Link>
        </div>
      </div>
    </section>
  );
}
