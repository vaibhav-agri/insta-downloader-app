import type { Metadata } from "next";
import Link from "next/link";
import HowItWorksSection from "@/components/HowItWorksSection";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Instagram Downloader Tools | Instagram-Story Viewer",
  description:
    "Explore dedicated tools to download Instagram Reels, videos, posts, and public @username profile media quickly.",
};

const TOOL_CARDS = [
  {
    badge: "REELS & VIDEO",
    title: "Reel & Video Downloader",
    desc: "Paste any public Reel or video link to preview and save high-quality MP4 media directly without logging in.",
    points: ["Supports public Reels & videos", "No account login required", "Fast link-to-preview flow"],
    cta: "Use Link Tool on Home",
    href: "/#tools",
    accent: "text-pink-400 border-pink-500/30 bg-pink-500/10",
  },
  {
    badge: "POSTS & CAROUSELS",
    title: "Post & Photo Saver",
    desc: "Fetch public photo posts and multi-item carousels cleanly so you can pick the exact frame you want.",
    points: ["Clean photo & post preview", "Works on mobile & desktop", "Zero watermark clutter"],
    cta: "Open Post Downloader",
    href: "/#tools",
    accent: "text-amber-400 border-amber-500/30 bg-amber-500/10",
  },
  {
    badge: "@USERNAME",
    title: "Profile & Avatar Lookup",
    desc: "Enter a public @username to view profile details, HD avatar preview, and recent public posts or Reels.",
    points: ["Quick @handle lookup", "HD profile avatar preview", "Browse recent media easily"],
    cta: "Search by Username",
    href: "/#tools",
    accent: "text-purple-400 border-purple-500/30 bg-purple-500/10",
  },
];

export default function ToolsPage() {
  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-100">
      <section className="mx-auto max-w-6xl px-3 pt-10 pb-8 sm:px-6 sm:pt-14">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/90 px-3 py-1 text-[11px] font-medium text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>Dedicated Tool Suite</span>
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Instagram{" "}
            <span className="bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
              Downloader Tools
            </span>
          </h1>
          <p className="mt-2.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
            Pick the right workflow for public Reels, posts, or @username profile
            exploration, then jump straight into the main tool box.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
          {TOOL_CARDS.map((tool) => (
            <div
              key={tool.title}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-zinc-900/60 p-5"
            >
              <div>
                <span
                  className={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-wider ${tool.accent}`}
                >
                  {tool.badge}
                </span>
                <h2 className="mt-3 text-lg font-bold text-white">{tool.title}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {tool.desc}
                </p>

                <ul className="mt-4 space-y-1.5 text-xs text-zinc-300">
                  {tool.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-pink-400" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-3 border-t border-zinc-800/80">
                <Link
                  href={tool.href}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 transition hover:text-pink-400"
                >
                  <span>{tool.cta}</span>
                  <span aria-hidden="true">-&gt;</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <HowItWorksSection />
      <SiteFooter />
    </main>
  );
}