import Link from "next/link";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/portfolio";
import { Container } from "./Container";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-surface-white/95 backdrop-blur-sm">
      <Container className="relative flex min-h-20 items-center justify-between gap-4 py-3">
        <Link
          href="/"
          className="inline-flex min-w-0 items-center gap-3 text-navy-900 transition-colors hover:text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lava-600 focus-visible:ring-offset-2 rounded-sm"
        >
          <span
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] bg-lava-600 font-mono text-base font-semibold leading-none text-white"
            aria-hidden="true"
          >
            S
          </span>
          <span className="flex min-w-0 flex-col">
            <span
              translate="no"
              className="text-base font-semibold leading-tight tracking-tight sm:text-xl"
            >
              {SITE_CONFIG.shortName}
            </span>
            <span className="mt-0.5 font-mono text-[11px] leading-snug text-slate-600">
              {SITE_CONFIG.role} · {SITE_CONFIG.location}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-navy-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lava-600 focus-visible:ring-offset-2 rounded-sm"
            >
              {item.label}
            </a>
          ))}
          <a
            href={SITE_CONFIG.contactHref}
            className="inline-flex h-9 items-center justify-center rounded-md bg-lava-600 px-4 text-sm font-medium text-white transition-colors hover:bg-lava-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lava-600 focus-visible:ring-offset-2"
          >
            Contact
          </a>
        </nav>

        <MobileMenu items={NAV_ITEMS} contactHref={SITE_CONFIG.contactHref} />
      </Container>
    </header>
  );
}
