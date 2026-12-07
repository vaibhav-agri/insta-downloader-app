"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const POPULAR_TAGS = [
  "Instagram Reel Downloader",
  "Story Viewer",
  "HD Profile Picture",
  "Carousel Saver",
  "Private Account Info",
  "Free Video Saver",
  "No Login Needed",
];

export default function SiteFooter() {
  const router = useRouter();

  const jumpToTool = (mode: "link" | "username") => {
    if (typeof window !== "undefined" && window.location.pathname === "/") {
      const toolEl =
        document.getElementById("tools") ||
        document.querySelector('[data-tool-mode]');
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
    <footer className="relative z-10 border-t border-zinc-800 bg-zinc-950/95 pt-12 pb-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-base font-extrabold text-white">
              Instagram-
              <span className="bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                Story Viewer
              </span>
            </p>
            <p className="mt-2.5 text-xs text-zinc-400 leading-relaxed">
              A fast, free tool to preview and download public Instagram Reels,
              posts, and HD profile pictures.
            </p>
            <p className="mt-3 text-[11px] font-medium text-emerald-400">
              🔒 Secure HTTPS connection
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Popular Tools
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-zinc-400">
              <li>
                <button
                  type="button"
                  onClick={() => jumpToTool("link")}
                  className="hover:text-white transition"
                >
                  Reels &amp; Video Downloader
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToTool("link")}
                  className="hover:text-white transition"
                >
                  Post &amp; Carousel Saver
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToTool("username")}
                  className="hover:text-white transition"
                >
                  HD Profile DP Viewer
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToTool("username")}
                  className="hover:text-white transition"
                >
                  Profile Reels Explorer
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Quick Guides
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-zinc-400">
              <li>
                <Link href="/#guides" className="hover:text-white transition">
                  How to Copy a Reel Link
                </Link>
              </li>
              <li>
                <Link href="/#guides" className="hover:text-white transition">
                  Save HD Profile Pictures
                </Link>
              </li>
              <li>
                <Link href="/#guides" className="hover:text-white transition">
                  Public vs Private Accounts
                </Link>
              </li>
              <li>
                <Link href="/#guides" className="hover:text-white transition">
                  Where Downloads Are Saved
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition">
                  Blog &amp; Tutorials
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Legal &amp; Privacy
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-zinc-400">
              <li>
                <Link href="/#use-cases" className="hover:text-white transition">
                  Privacy-First Design
                </Link>
              </li>
              <li>
                <Link href="/#guides" className="hover:text-white transition">
                  Creator Rights &amp; Fair Use
                </Link>
              </li>
              <li>
                <Link href="/#tools" className="hover:text-white transition">
                  Public Media Only
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-zinc-800 pt-6">
          <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
            POPULAR SEARCHES &amp; TOOLS
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {POPULAR_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => jumpToTool("link")}
                className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-[11px] text-zinc-400 hover:-translate-y-0.5 hover:border-pink-500/40 hover:text-white transition-all"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 border-t border-zinc-800 pt-5 text-center text-[11px] text-zinc-500">
          © 2026 Instagram Story Viewer. All rights reserved. Disclaimer:
          Instagram Story Viewer is an independent tool and is not affiliated
          with Instagram™ or Meta Platforms, Inc.
        </div>
      </div>
    </footer>
  );
}