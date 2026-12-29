import Image from "next/image";
import { SITE_CONFIG } from "@/data/portfolio";
import { Container } from "@/components/layout/Container";

export function Hero() {
  return (
    <section className="bg-surface-white py-16 sm:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <h1 className="text-2xl font-semibold tracking-tight text-navy-900 sm:whitespace-nowrap sm:text-[2.125rem] sm:leading-tight">
              {SITE_CONFIG.headline}
            </h1>
            <p className="mt-3 max-w-2xl text-balance text-xl font-medium tracking-tight text-navy-800 sm:text-2xl sm:leading-snug">
              {SITE_CONFIG.subheadline}
            </p>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              {SITE_CONFIG.bio}
            </p>
          </div>

          <div className="lg:col-span-4 lg:justify-self-end">
            <div className="relative mx-auto w-full max-w-[260px] lg:mx-0">
              {SITE_CONFIG.profileImage ? (
                <div className="relative aspect-square w-full overflow-hidden rounded-lg border border-border-subtle bg-surface-subtle">
                  <Image
                    src={SITE_CONFIG.profileImage}
                    alt={`${SITE_CONFIG.name} portrait`}
                    fill
                    priority
                    sizes="260px"
                    className="object-cover object-top"
                  />
                </div>
              ) : (
                <div
                  className="relative aspect-square w-full overflow-hidden rounded-lg border border-border-subtle bg-navy-900 p-6 text-white"
                  role="img"
                  aria-label="Portrait placeholder for Sabarinesan Subramaniam"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-1 bg-lava-500"
                    aria-hidden="true"
                  />
                  <svg
                    viewBox="0 0 220 220"
                    className="h-full w-full"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 44H220M0 88H220M0 132H220M0 176H220"
                      stroke="rgba(255,255,255,0.06)"
                      strokeWidth="1"
                    />
                    <path
                      d="M44 0V220M88 0V220M132 0V220M176 0V220"
                      stroke="rgba(255,255,255,0.06)"
                      strokeWidth="1"
                    />
                    <rect
                      x="36"
                      y="36"
                      width="148"
                      height="148"
                      rx="6"
                      stroke="rgba(255,255,255,0.16)"
                      strokeWidth="1"
                    />
                    <text
                      x="110"
                      y="124"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="44"
                      fontWeight="500"
                      letterSpacing="-1.5"
                      fontFamily="var(--font-dm-sans), sans-serif"
                    >
                      SS
                    </text>
                    <rect x="166" y="46" width="8" height="8" rx="1.5" fill="#FF3621" />
                  </svg>
                  <div className="absolute inset-x-6 bottom-5 flex items-center justify-between border-t border-white/15 pt-3 font-mono text-[11px] text-slate-300">
                    <span>8+ YRS DATA ENG</span>
                    <span className="text-lava-500">LAKEHOUSE</span>
                  </div>
                </div>
              )}

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <a
                  href="#projects"
                  className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-md bg-lava-600 px-3 text-sm font-medium text-white transition-colors hover:bg-lava-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lava-600 focus-visible:ring-offset-2"
                >
                  View Projects
                </a>
                <a
                  href={SITE_CONFIG.resumeHref}
                  className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-md border border-navy-900 bg-surface-white px-3 text-sm font-medium text-navy-900 transition-colors hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 focus-visible:ring-offset-2"
                >
                  About Me
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
