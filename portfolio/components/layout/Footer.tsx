import { SITE_CONFIG, SOCIAL_LINKS, type SocialLink } from "@/data/portfolio";
import { Container } from "./Container";

function SocialIcon({ label }: { label: SocialLink["label"] }) {
  switch (label) {
    case "GitHub":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
  }
}

export function Footer() {
  return (
    <footer
      id="contact"
      className="scroll-mt-20 border-t-2 border-lava-500 bg-navy-900 text-white"
    >
      <Container className="py-16 sm:py-20">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs tracking-wide text-lava-500">
              {"// GET IN TOUCH"}
            </p>
            <h2 className="mt-3 text-balance text-2xl font-medium tracking-tight text-white sm:text-3xl">
              Interested in working together or just want to say hi?
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
              Always happy to discuss data platform architecture, Databricks
              migrations, or engineering collaborations.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={SITE_CONFIG.emailHref}
                aria-label={SITE_CONFIG.emailLabel}
                title={SITE_CONFIG.emailLabel}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-lava-600 text-white transition-colors hover:bg-lava-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </a>
              <span className="font-mono text-xs text-slate-400">
                {SITE_CONFIG.location}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-slate-200 transition-colors hover:border-lava-500 hover:bg-navy-950 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
              >
                <SocialIcon label={link.label} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <span className="tabular-nums">2026</span> {SITE_CONFIG.name}
          </p>
          <p className="font-mono text-[11px] text-slate-400">
            Built with Next.js &amp; Tailwind CSS
          </p>
        </div>
      </Container>
    </footer>
  );
}
