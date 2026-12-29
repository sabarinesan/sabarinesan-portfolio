"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { CertificationItem } from "@/data/portfolio";

interface CertificationCarouselProps {
  certifications: readonly CertificationItem[];
  recipientName: string;
}

const ROTATION_INTERVAL_MS = 3500;

export function CertificationCarousel({
  certifications,
  recipientName,
}: CertificationCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const count = certifications.length;

  useEffect(() => {
    if (count <= 1 || isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, ROTATION_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [count, isPaused]);

  if (count === 0) return null;

  const activeCert = certifications[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % count);
  };

  return (
    <div className="mt-10">
      <div className="mx-auto flex max-w-3xl items-center gap-3 sm:gap-5">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous certification"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border-subtle bg-surface-white text-navy-900 transition-colors hover:border-lava-500 hover:text-lava-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lava-600 focus-visible:ring-offset-2 sm:h-11 sm:w-11"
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

        <div className="min-w-0 flex-1 overflow-hidden rounded-lg border border-border-subtle bg-surface-white">
          <div className="relative aspect-[16/10] w-full bg-navy-900">
            {activeCert.image ? (
              <Image
                src={activeCert.image}
                alt={`${activeCert.name} certificate`}
                fill
                sizes="(min-width: 768px) 672px, 100vw"
                className="bg-surface-white object-contain p-4"
              />
            ) : (
              <div className="relative flex h-full w-full flex-col justify-between p-6 text-white sm:p-10">
                <div
                  className="absolute inset-x-0 top-0 h-1 bg-lava-500"
                  aria-hidden="true"
                />
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-slate-300">
                    <span
                      className="h-2 w-2 rounded-[2px] bg-lava-500"
                      aria-hidden="true"
                    />
                    {activeCert.issuer}
                  </span>
                  <span className="rounded border border-white/15 px-2.5 py-0.5 font-mono text-[11px] tabular-nums text-slate-300">
                    VERIFIED · {activeCert.year}
                  </span>
                </div>

                <div className="my-auto py-4">
                  <p className="font-mono text-[11px] text-lava-500">
                    CERTIFICATE OF ACHIEVEMENT
                  </p>
                  <h3 className="mt-2 max-w-lg text-balance text-lg font-semibold tracking-tight text-white sm:text-2xl">
                    {activeCert.name}
                  </h3>
                  <p className="mt-3 text-sm text-slate-300">
                    Awarded to{" "}
                    <span className="font-medium text-white">
                      {recipientName}
                    </span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-4 font-mono text-[11px] text-slate-400">
                  <span>{activeCert.credentialCode}</span>
                  <span>Drop photo in public/images/certs/</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next certification"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border-subtle bg-surface-white text-navy-900 transition-colors hover:border-lava-500 hover:text-lava-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lava-600 focus-visible:ring-offset-2 sm:h-11 sm:w-11"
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

      <div className="mx-auto mt-4 flex max-w-3xl items-center justify-center gap-4">
        <div className="flex items-center gap-2" role="tablist" aria-label="Select certification">
          {certifications.map((cert, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={cert.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show ${cert.name}`}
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
              ? "Resume certification rotation"
              : "Pause certification rotation"
          }
          aria-pressed={isPaused}
          className="font-mono text-xs text-slate-500 transition-colors hover:text-navy-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lava-600 focus-visible:ring-offset-2 rounded-sm"
        >
          {isPaused ? "Play" : "Pause"}
        </button>
      </div>
    </div>
  );
}
