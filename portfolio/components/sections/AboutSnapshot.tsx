import {
  ABOUT_NARRATIVE,
  EXPERIENCE_TIMELINE,
  SKILL_GROUPS,
} from "@/data/portfolio";
import { Container } from "@/components/layout/Container";

export function AboutSnapshot() {
  return (
    <section id="about" className="scroll-mt-20 bg-surface-white py-16 sm:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium tracking-wide text-lava-600">
              {"// ABOUT ME"}
            </p>
            <h2 className="mt-2.5 text-balance text-2xl font-semibold tracking-tight text-navy-900 sm:text-3xl">
              End-to-end ownership, from discovery to production
            </h2>

            <div className="mt-5 space-y-4 text-base leading-7 text-slate-600">
              {ABOUT_NARRATIVE.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="space-y-10 lg:col-span-7">
            <div>
              <h3 className="text-sm font-semibold text-navy-900">
                Technical Stack
              </h3>
              <div className="mt-4 divide-y divide-border-subtle rounded-lg border border-border-subtle bg-surface-white">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.category}
                    className="grid grid-cols-1 gap-2 px-5 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                  >
                    <p className="font-mono text-xs font-medium text-slate-500 sm:col-span-4">
                      {group.category}
                    </p>
                    <ul className="flex flex-wrap gap-1.5 sm:col-span-8">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="rounded border border-border-subtle bg-surface-subtle px-2.5 py-1 font-mono text-xs text-navy-900"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div id="experience" className="scroll-mt-20">
              <h3 className="text-sm font-semibold text-navy-900">
                Experience
              </h3>
              <ol className="mt-4 divide-y divide-border-subtle border-y border-border-subtle">
                {EXPERIENCE_TIMELINE.map((entry) => (
                  <li
                    key={`${entry.company}-${entry.period}`}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4"
                  >
                    <p className="font-mono text-xs tabular-nums text-slate-500 sm:col-span-4 sm:pt-0.5">
                      {entry.period}
                    </p>
                    <div className="min-w-0 sm:col-span-8">
                      <p className="text-base font-semibold text-navy-900">
                        {entry.role}
                      </p>
                      <p className="text-sm font-medium text-slate-600">
                        {entry.company}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {entry.focus}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
