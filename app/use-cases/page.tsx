import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Use Cases | Instagram-Story Viewer",
  description:
    "See how creators, marketers, researchers, and everyday users save public Instagram media efficiently.",
};

const USE_CASES = [
  {
    tag: "CREATORS & EDITORS",
    title: "Save Reference Reels & Editing Ideas",
    desc: "Keep a local swipe file of public transitions, audio hooks, and framing references so you can review them offline while planning shoots.",
    benefit: "Quick link-based workflow",
  },
  {
    tag: "BRANDS & MARKETING",
    title: "Track Public Campaign Posts & Profiles",
    desc: "Check public creator profiles, avatars, and recent posts during campaign research without needing to log into a secondary Instagram account.",
    benefit: "Fast @username lookup",
  },
  {
    tag: "STUDENTS & RESEARCHERS",
    title: "Archive Public Visual Examples",
    desc: "Collect public posts and visual references for presentations, moodboards, or social media case studies cleanly.",
    benefit: "Organized preview before saving",
  },
  {
    tag: "EVERYDAY USERS",
    title: "Watch Saved Public Clips Offline",
    desc: "Save public Reels or photos to your phone or laptop for flights, low-network travel, or personal reference.",
    benefit: "Mobile-friendly dark UI",
  },
];

export default function UseCasesPage() {
  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-100">
      <section className="mx-auto max-w-6xl px-3 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/90 px-3 py-1 text-[11px] font-medium text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500" />
            <span>Practical Workflows</span>
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Popular{" "}
            <span className="bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
              Use Cases
            </span>
          </h1>
          <p className="mt-2.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
            Whether you are building a creative moodboard or checking a public
            profile, choose the flow that fits your task.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
          {USE_CASES.map((item, idx) => (
            <article
              key={item.title}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-zinc-900/60 p-5 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-purple-300">
                    {item.tag}
                  </span>
                  <span className="font-mono text-xs text-zinc-500">
                    0{idx + 1}
                  </span>
                </div>

                <h2 className="mt-3 text-xl font-bold text-white">{item.title}</h2>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                  {item.desc}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-zinc-800/80 pt-3.5 text-xs">
                <span className="text-zinc-300">{item.benefit}</span>
                <Link
                  href="/#tools"
                  className="font-bold text-pink-400 transition hover:text-amber-400"
                >
                  Try Now -&gt;
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/#tools"
            className="rounded-xl bg-gradient-to-r from-amber-500 via-pink-500 to-purple-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg transition hover:brightness-110"
          >
            Go to Downloader Tool
          </Link>
          <Link
            href="/guides"
            className="rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-xs font-bold text-zinc-200 transition hover:border-pink-500/50 hover:text-white"
          >
            Read Step-by-Step Guides
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}