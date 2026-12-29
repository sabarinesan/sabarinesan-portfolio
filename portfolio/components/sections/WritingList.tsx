import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { getAllPosts } from "@/lib/blog";

function formatIsoDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export function WritingList() {
  const latestPosts = getAllPosts().slice(0, 3);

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
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-navy-900 transition-colors hover:text-lava-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lava-600 rounded-sm"
          >
            <span>View all articles</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <ul className="mt-8 divide-y divide-border-subtle border-y border-border-subtle">
          {latestPosts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group grid grid-cols-1 gap-2 py-6 transition-colors sm:grid-cols-12 sm:items-baseline sm:gap-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lava-600 rounded-sm"
              >
                <div className="flex items-center gap-3 font-mono text-xs tabular-nums text-slate-500 sm:col-span-3 sm:flex-col sm:items-start sm:gap-1">
                  <time dateTime={post.date}>{formatIsoDate(post.date)}</time>
                  <span>{post.readingTime}</span>
                </div>

                <div className="min-w-0 sm:col-span-9">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold tracking-tight text-navy-900 transition-colors group-hover:text-lava-600 sm:text-lg">
                      {post.title}
                    </h3>
                    <span className="shrink-0 font-mono text-[11px] text-slate-500">
                      {post.category}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">
                    {post.description}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
