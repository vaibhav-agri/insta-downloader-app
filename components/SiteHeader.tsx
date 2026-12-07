"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SiteHeader() {
  const router = useRouter();

  const jumpToTool = (mode: "link" | "username") => {
    if (typeof window !== "undefined" && window.location.pathname === "/") {
      const toolEl =
        document.getElementById("tools") ||
        document.querySelector("[data-tool-mode]");
      if (toolEl) {
        toolEl.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      window.dispatchEvent(
        new CustomEvent("switch-tool-mode", { detail: { mode } })
      );
      return;
    }

    router.push(`/?mode=${mode}#tools`);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white shadow-lg transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V3"
              />
            </svg>
          </div>
          <span className="text-lg font-extrabold tracking-tight text-white">
            Instagram-
            <span className="bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
              Story Viewer
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-zinc-800 bg-zinc-900/90 px-2 py-1 text-xs font-medium text-zinc-300 md:flex">
          <Link
            href="/#tools"
            className="rounded-full px-3.5 py-1.5 hover:bg-zinc-800 hover:text-white transition"
          >
            Tools
          </Link>
          <Link
            href="/#use-cases"
            className="rounded-full px-3.5 py-1.5 hover:bg-zinc-800 hover:text-white transition"
          >
            Use Cases
          </Link>
          <Link
            href="/#guides"
            className="rounded-full px-3.5 py-1.5 hover:bg-zinc-800 hover:text-white transition"
          >
            Guides
          </Link>
          <Link
            href="/blog"
            className="rounded-full px-3.5 py-1.5 hover:bg-zinc-800 hover:text-white transition"
          >
            Blog
          </Link>
          <span className="flex items-center gap-2 rounded-full px-3.5 py-1.5 text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Live API
          </span>
        </nav>

        <button
          type="button"
          onClick={() => jumpToTool("link")}
          className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:border-pink-500/40 hover:bg-zinc-800 transition"
        >
          No Login
        </button>
      </div>
    </header>
  );
}