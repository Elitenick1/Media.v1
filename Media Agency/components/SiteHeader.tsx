import Link from "next/link";
import { MobileNav } from "@/components/MobileNav";
import { brand } from "@/lib/site";

const nav = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/approach", label: "Approach" },
  { href: "/about", label: "About" },
  { href: "/creatives", label: "For creatives" },
  { href: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="relative sticky top-0 z-50 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-display text-xl tracking-[0.22em] text-paper transition hover:text-ember"
        >
          {brand.name}
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-mist transition hover:text-paper"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <MobileNav />
          <Link
            href="/contact"
            className="rounded-full border border-line bg-panel/70 px-4 py-2 text-sm font-semibold text-paper transition hover:border-gold/50 hover:bg-panel focus-visible:focus-ring"
          >
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
}
