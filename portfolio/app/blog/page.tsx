import type { Metadata } from "next";
import { BlogList } from "@/components/blog/BlogList";
import { Container } from "@/components/layout/Container";
import { SITE_CONFIG } from "@/data/portfolio";
import { getAllCategoriesAndTags, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: `Writing — ${SITE_CONFIG.name}`,
  description:
    "Technical articles and engineering notes on Databricks, medallion lakehouse architecture, AI agents, PySpark, and developer workflows.",
  openGraph: {
    title: `Writing — ${SITE_CONFIG.name}`,
    description:
      "Technical articles and engineering notes on Databricks, medallion lakehouse architecture, AI agents, PySpark, and developer workflows.",
    type: "website",
    locale: "en_US",
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const { categories, tags } = getAllCategoriesAndTags();

  return (
    <section className="bg-surface-white py-16 sm:py-24">
      <Container>
        <header className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wide text-lava-600">
            {"// WRITING"}
          </p>
          <h1 className="mt-2.5 text-balance text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
            Engineering Articles &amp; Notes
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Deep dives on Databricks lakehouse patterns, AI engineering
            workflows, PySpark reliability, and modern CI/CD practices.
          </p>
        </header>

        <BlogList posts={posts} categories={categories} tags={tags} />
      </Container>
    </section>
  );
}
