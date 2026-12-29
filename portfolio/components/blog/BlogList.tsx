"use client";

import { useState } from "react";
import type { BlogPostMeta } from "@/lib/blog";
import { BlogCard } from "./BlogCard";
import { TagPill } from "./TagPill";

interface BlogListProps {
  posts: readonly BlogPostMeta[];
  categories: readonly string[];
  tags: readonly string[];
}

export function BlogList({ posts, categories, tags }: BlogListProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;
    const matchesTag =
      selectedTag === null || post.tags.includes(selectedTag);
    return matchesCategory && matchesTag;
  });

  const hasActiveFilter = selectedCategory !== "All" || selectedTag !== null;

  const resetFilters = () => {
    setSelectedCategory("All");
    setSelectedTag(null);
  };

  return (
    <div className="mt-10">
      <div className="space-y-4 rounded-lg border border-border-subtle bg-surface-subtle p-5">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter articles by category"
        >
          <span className="mr-1 font-mono text-xs font-medium text-slate-600">
            Category:
          </span>
          <TagPill
            label="All"
            active={selectedCategory === "All"}
            onClick={() => setSelectedCategory("All")}
          />
          {categories.map((category) => (
            <TagPill
              key={category}
              label={category}
              active={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
            />
          ))}
        </div>

        {tags.length > 0 ? (
          <div
            className="flex flex-wrap items-center gap-2 border-t border-border-subtle pt-4"
            role="group"
            aria-label="Filter articles by tag"
          >
            <span className="mr-1 font-mono text-xs font-medium text-slate-600">
              Tags:
            </span>
            {tags.map((tag) => {
              const isSelected = selectedTag === tag;
              return (
                <TagPill
                  key={tag}
                  label={`#${tag}`}
                  variant="accent"
                  active={isSelected}
                  onClick={() => setSelectedTag(isSelected ? null : tag)}
                />
              );
            })}
          </div>
        ) : null}
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p
          className="font-mono text-xs tabular-nums text-slate-600"
          aria-live="polite"
        >
          Showing {filteredPosts.length} of {posts.length}{" "}
          {posts.length === 1 ? "article" : "articles"}
        </p>
        {hasActiveFilter ? (
          <button
            type="button"
            onClick={resetFilters}
            className="font-mono text-xs font-medium text-lava-600 transition-colors hover:text-lava-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lava-600 rounded-sm"
          >
            Reset filters
          </button>
        ) : null}
      </div>

      {filteredPosts.length > 0 ? (
        <div className="mt-6 space-y-5">
          {filteredPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-lg border border-border-subtle bg-surface-subtle p-10 text-center">
          <p className="text-base font-medium text-navy-900">
            No articles match the selected filters.
          </p>
          <p className="mt-1.5 text-sm text-slate-600">
            Try clearing a tag or switching back to all categories.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex h-10 items-center justify-center rounded-md bg-navy-900 px-4 text-sm font-medium text-white transition-colors hover:bg-navy-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lava-600"
          >
            Show all articles
          </button>
        </div>
      )}
    </div>
  );
}
