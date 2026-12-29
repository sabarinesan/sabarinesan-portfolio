import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/blog/MdxComponents";
import { TagPill } from "@/components/blog/TagPill";
import { Container } from "@/components/layout/Container";
import { SITE_CONFIG } from "@/data/portfolio";
import { getAllPosts, getPostBySlug } from "@/lib/blog";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

function formatPublishedDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: `Article Not Found — ${SITE_CONFIG.name}`,
    };
  }

  return {
    title: `${post.meta.title} — ${SITE_CONFIG.name}`,
    description: post.meta.description,
    openGraph: {
      title: post.meta.title,
      description: post.meta.description,
      type: "article",
      publishedTime: post.meta.date,
      tags: post.meta.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.meta.title,
      description: post.meta.description,
    },
  };
}

async function BlogPostContent({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mt-8">
      <header className="border-b border-border-subtle pb-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-slate-500">
          <span className="font-medium text-lava-600">
            {post.meta.category}
          </span>
          <span aria-hidden="true">·</span>
          <time dateTime={post.meta.date} className="tabular-nums">
            {formatPublishedDate(post.meta.date)}
          </time>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{post.meta.readingTime}</span>
        </div>

        <h1 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl sm:leading-[1.15]">
          {post.meta.title}
        </h1>

        <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
          {post.meta.description}
        </p>

        {post.meta.tags.length > 0 ? (
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Article tags">
            {post.meta.tags.map((tag) => (
              <li key={tag}>
                <TagPill label={`#${tag}`} />
              </li>
            ))}
          </ul>
        ) : null}
      </header>

      <div className="mt-8">
        <MDXRemote source={post.content} components={mdxComponents} />
      </div>
    </article>
  );
}

function ArticleFallback() {
  return (
    <div className="mt-8 space-y-4" aria-busy="true" aria-label="Loading article">
      <div className="h-4 w-48 rounded bg-surface-subtle" />
      <div className="h-9 w-3/4 rounded bg-surface-subtle" />
      <div className="h-5 w-full rounded bg-surface-subtle" />
      <div className="h-5 w-5/6 rounded bg-surface-subtle" />
    </div>
  );
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  return (
    <div className="bg-surface-white py-14 sm:py-20">
      <Container>
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-slate-600 transition-colors hover:text-lava-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lava-600 rounded-sm"
            >
              <span aria-hidden="true">←</span>
              <span>Back to all articles</span>
            </Link>
          </nav>

          <Suspense fallback={<ArticleFallback />}>
            <BlogPostContent params={params} />
          </Suspense>
        </div>
      </Container>
    </div>
  );
}
