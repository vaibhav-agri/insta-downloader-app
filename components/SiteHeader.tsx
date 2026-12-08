"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Tools", href: "/tools" },
  { label: "Use Cases", href: "/use-cases" },
  { label: "Guides", href: "/guides" },
  { label: "Blog", href: "/blog" },
];

export default function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800/80 bg-[#09090b]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Brand Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white shadow-md">
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.3}
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4v11m0 0l-4-4m4 4l4-4M4 17v1a2 2 0 002 2h12a2 2 0 002-2v-1"
              />
            </svg>
          </span>
          <span className="whitespace-nowrap text-base font-extrabold tracking-tight text-white sm:text-lg">
            Instagram-
            <span className="bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
              Story Viewer
            </span>
          </span>
        </Link>

        {/* Desktop Center Pill Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-full border border-zinc-800/90 bg-zinc-900/90 px-2 py-1.5 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#tools"
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-emerald-400 transition hover:bg-emerald-500/10"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>Live API</span>
          </Link>
        </nav>

        {/* Desktop Right Badge / Action ("No Login" replaced) */}
        <div className="hidden items-center md:flex">
          <Link
            href="/#tools"
            className="rounded-xl border border-zinc-800 bg-zinc-900/90 px-4 py-2 text-xs font-semibold text-zinc-100 transition hover:border-pink-500/50 hover:bg-zinc-800"
          >
            Instant HD
          </Link>
        </div>

        {/* Mobile Menu Toggle Button (Replaces "No Login" on mobile) */}
        <div className="flex items-center md:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/90 text-zinc-200 transition hover:border-pink-500/40 hover:bg-zinc-800 hover:text-white active:scale-95"
          >
            {mobileMenuOpen ? (
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 7h16M4 12h16M4 17h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-zinc-800/90 bg-[#0b0b0e]/98 px-4 py-4 backdrop-blur-lg md:hidden"
        >
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col space-y-1.5"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-200 transition hover:bg-zinc-900 hover:text-white"
              >
                <span>{item.label}</span>
                <span className="text-xs text-zinc-500">-&gt;</span>
              </Link>
            ))}

            <div className="pt-2">
              <Link
                href="/#tools"
                onClick={closeMenu}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 via-pink-500 to-purple-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg transition hover:brightness-110"
              >
                <span className="h-2 w-2 rounded-full bg-white" />
                <span>Start Free • Live API</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}