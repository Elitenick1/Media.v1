import Link from "next/link";
import { brand } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="border-t border-line/80 pt-14" />
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-2xl text-paper">{brand.name}</p>
            <p className="mt-2 max-w-sm text-sm text-mist">
              Sports marketing media for programs that need national-quality social without
              national-size creative teams.
            </p>
          </div>
          <div className="flex flex-wrap gap-10 text-sm">
            <div className="flex flex-col gap-3">
              <span className="font-semibold text-paper">Explore</span>
              <Link href="/work" className="text-mist hover:text-paper">
                Work
              </Link>
              <Link href="/services" className="text-mist hover:text-paper">
                Services
              </Link>
              <Link href="/approach" className="text-mist hover:text-paper">
                Approach
              </Link>
              <Link href="/about" className="text-mist hover:text-paper">
                About
              </Link>
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-semibold text-paper">Connect</span>
              <Link href="/creatives" className="text-mist hover:text-paper">
                For creatives
              </Link>
              <Link href="/contact" className="text-mist hover:text-paper">
                Contact
              </Link>
              <a
                href={`mailto:hello@${brand.domain}`}
                className="text-mist hover:text-paper"
              >
                hello@{brand.domain}
              </a>
            </div>
          </div>
        </div>
        <p className="mt-12 text-xs text-mist/80">
          © {year} {brand.name}. Creative is a recruiting surface.
        </p>
      </div>
    </footer>
  );
}
