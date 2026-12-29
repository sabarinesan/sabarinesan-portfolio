"use client";

import { useEffect, useState } from "react";
import {
  PROJECT_FILTERS,
  type ProjectFilter,
  type ProjectItem,
} from "@/data/portfolio";

interface ProjectCarouselProps {
  projects: readonly ProjectItem[];
}

const ROTATION_INTERVAL_MS = 4500;

export function ProjectCarousel({ projects }: ProjectCarouselProps) {
  const [selectedFilter, setSelectedFilter] = useState<ProjectFilter>("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const filteredProjects =
    selectedFilter === "All"
      ? projects
      : projects.filter((project) => project.category === selectedFilter);

  const count = filteredProjects.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;

  useEffect(() => {
    if (count <= 1 || isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, ROTATION_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [count, isPaused, selectedFilter]);

  const handleFilterChange = (filter: ProjectFilter) => {
    setSelectedFilter(filter);
    setActiveIndex(0);
  };

  const handlePrev = () => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const handleNext = () => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev + 1) % count);
  };

  const activeProject = count > 0 ? filteredProjects[safeIndex] : null;

  return (
    <div className="mt-8">
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter projects by category"
      >
        {PROJECT_FILTERS.map((filter) => {
          const isSelected = filter === selectedFilter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => handleFilterChange(filter)}
              aria-pressed={isSelected}
              className={`inline-flex h-9 items-center justify-center rounded-md border px-3.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lava-600 focus-visible:ring-offset-2 ${
                isSelected
                  ? "border-navy-900 bg-navy-900 text-white"
                  : "border-border-subtle bg-surface-white text-slate-600 hover:border-navy-900 hover:text-navy-900"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {activeProject ? (
        <div className="mt-8">
          <div className="mx-auto flex max-w-3xl items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={handlePrev}
              disabled={count <= 1}
              aria-label="Previous project"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border-subtle bg-surface-white text-navy-900 transition-colors hover:border-lava-500 hover:text-lava-600 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lava-600 focus-visible:ring-offset-2 sm:h-11 sm:w-11"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M11.25 4L6.25 9L11.25 14"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <article className="group relative min-w-0 flex-1 overflow-hidden rounded-lg border border-border-subtle bg-surface-white p-6 sm:p-8">
              <div
                className="absolute inset-x-0 top-0 h-[3px] bg-lava-500"
                aria-hidden="true"
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-xs text-slate-500">
                  {activeProject.category} · {activeProject.domain}
                </p>
                <span className="font-mono text-xs tabular-nums text-slate-500">
                  {String(safeIndex + 1).padStart(2, "0")} /{" "}
                  {String(count).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-3 text-balance text-xl font-semibold tracking-tight text-navy-900 sm:text-2xl">
                {activeProject.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                {activeProject.summary}
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-600 sm:text-base">
                {activeProject.outcome}
              </p>

              <ul
                className="mt-6 flex flex-wrap gap-1.5"
                aria-label={`${activeProject.title} technologies`}
              >
                {activeProject.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded border border-border-subtle bg-surface-subtle px-2.5 py-1 font-mono text-xs text-navy-900"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-border-subtle pt-4">
                <a
                  href={activeProject.href}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-900 transition-colors hover:text-lava-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lava-600 focus-visible:ring-offset-2 rounded-sm"
                >
                  <span>Read More</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>

            <button
              type="button"
              onClick={handleNext}
              disabled={count <= 1}
              aria-label="Next project"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border-subtle bg-surface-white text-navy-900 transition-colors hover:border-lava-500 hover:text-lava-600 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lava-600 focus-visible:ring-offset-2 sm:h-11 sm:w-11"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6.75 4L11.75 9L6.75 14"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          {count > 1 ? (
            <div className="mx-auto mt-4 flex max-w-3xl items-center justify-center gap-4">
              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Select featured project"
              >
                {filteredProjects.map((project, index) => {
                  const isActive = index === safeIndex;
                  return (
                    <button
                      key={project.slug}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show ${project.title}`}
                      onClick={() => setActiveIndex(index)}
                      className={`h-2 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lava-600 focus-visible:ring-offset-2 ${
                        isActive
                          ? "w-6 bg-lava-500"
                          : "w-2 bg-border-strong hover:bg-navy-900"
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={
                  isPaused
                    ? "Resume project rotation"
                    : "Pause project rotation"
                }
                aria-pressed={isPaused}
                className="font-mono text-xs text-slate-500 transition-colors hover:text-navy-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lava-600 focus-visible:ring-offset-2 rounded-sm"
              >
                {isPaused ? "Play" : "Pause"}
              </button>
            </div>
          ) : null}
        </div>
      ) : (
        <div className="mx-auto mt-8 max-w-3xl rounded-lg border border-border-subtle bg-surface-white p-8 text-center">
          <p className="font-mono text-xs text-slate-500">
            {selectedFilter}
          </p>
          <p className="mt-2 text-sm text-slate-600">
            No projects listed under {selectedFilter} yet. Add entries in{" "}
            <code className="font-mono text-xs text-navy-900">
              data/portfolio.ts
            </code>{" "}
            to display them here.
          </p>
        </div>
      )}
    </div>
  );
}
