"use client";

import { useEffect, useState } from "react";
import type { NavItem } from "@/data/portfolio";

interface MobileMenuProps {
  items: readonly NavItem[];
  contactHref: string;
}

export function MobileMenu({ items, contactHref }: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border-subtle text-navy-900 transition-colors hover:border-navy-900 hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lava-600 focus-visible:ring-offset-2"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
        >
          {open ? (
            <path
              d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M2.5 5H15.5M2.5 9H15.5M2.5 13H15.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          )}
        </svg>
      </button>

      {open ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full border-b border-border-subtle bg-surface-white px-6 py-4"
        >
          <ul className="flex flex-col gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-sm font-medium text-navy-900 transition-colors hover:bg-surface-subtle hover:text-lava-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lava-600"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={contactHref}
                onClick={() => setOpen(false)}
                className="block rounded-md bg-lava-600 px-3 py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-lava-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lava-600 focus-visible:ring-offset-2"
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </div>
  );
}
