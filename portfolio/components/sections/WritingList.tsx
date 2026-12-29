import { WRITING_PREVIEWS } from "@/data/portfolio";
import { Container } from "@/components/layout/Container";

export function WritingList() {
  return (
    <section
      id="writing"
      className="scroll-mt-20 bg-surface-white py-16 sm:py-24"
    >
      <Container>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium tracking-wide text-lava-600">
              {"// WRITING & INSIGHTS"}
            </p>
            <h2 className="mt-2.5 text-balance text-2xl font-semibold tracking-tight text-navy-900 sm:text-3xl">
              Engineering Notes
            </h2>
          </div>
          <p className="font-mono text-xs text-slate-500">
            MDX articles &amp; architecture notes
          </p>
        </div>

        <ul className="mt-8 divide-y divide-border-subtle border-y border-border-subtle">
          {WRITING_PREVIEWS.map((post) => (
            <li key={post.slug}>
              <a
                href={post.href}
                className="group grid grid-cols-1 gap-2 py-6 transition-colors sm:grid-cols-12 sm:items-baseline sm:gap-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lava-600 focus-visible:ring-offset-2 rounded-sm"
              >
                <div className="flex items-center gap-3 font-mono text-xs tabular-nums text-slate-500 sm:col-span-3 sm:flex-col sm:items-start sm:gap-1">
                  <time dateTime={post.date}>{post.date}</time>
                  <span>{post.readingTime}</span>
                </div>

                <div className="min-w-0 sm:col-span-9">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold tracking-tight text-navy-900 transition-colors group-hover:text-lava-600 sm:text-lg">
                      {post.title}
                    </h3>
                    <span className="shrink-0 font-mono text-[11px] text-slate-500">
                      {post.tag}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">
                    {post.summary}
                  </p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
