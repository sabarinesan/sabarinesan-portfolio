import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog";
import { TagPill } from "./TagPill";

interface BlogCardProps {
  post: BlogPostMeta;
}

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

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group rounded-lg border border-border-subtle bg-surface-white p-6 transition-colors hover:border-lava-500/70">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-slate-500">
        <span className="font-medium text-lava-600">{post.category}</span>
        <div className="flex items-center gap-2 tabular-nums">
          <time dateTime={post.date}>{formatIsoDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readingTime}</span>
        </div>
      </div>

      <h2 className="mt-3 text-balance text-xl font-semibold tracking-tight text-navy-900">
        <Link
          href={`/blog/${post.slug}`}
          className="rounded-sm transition-colors group-hover:text-lava-600 hover:text-lava-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lava-600"
        >
          {post.title}
        </Link>
      </h2>

      <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
        {post.description}
      </p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-4">
        <ul
          className="flex flex-wrap gap-1.5"
          aria-label={`${post.title} tags`}
        >
          {post.tags.map((tag) => (
            <li key={tag}>
              <TagPill label={`#${tag}`} />
            </li>
          ))}
        </ul>

        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-navy-900 transition-colors group-hover:text-lava-600 hover:text-lava-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lava-600 rounded-sm"
        >
          <span>Read article</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
