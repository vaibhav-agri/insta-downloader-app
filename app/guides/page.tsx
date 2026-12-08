import type { Metadata } from "next";
import Link from "next/link";
import HowItWorksSection from "@/components/HowItWorksSection";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Guides & Troubleshooting | Instagram-Story Viewer",
  description:
    "Step-by-step guides for downloading public Instagram Reels, posts, and profile media, plus tips for common issues.",
};

const QUICK_GUIDES = [
  {
    step: "GUIDE 01",
    title: "Copying a Public Reel or Post Link",
    body: "Open the post or Reel in the Instagram app or browser, tap the share/menu button, and choose Copy Link. Make sure the account is public.",
  },
  {
    step: "GUIDE 02",
    title: "Looking Up Media by @username",
    body: "Switch to the Username / Profile tab, type the public handle (with or without @), and click Fetch Media to inspect available items.",
  },
  {
    step: "GUIDE 03",
    title: "Fixing Failed or Empty Fetches",
    body: "Private accounts, deleted links, or extra tracking text around a URL can cause fetch failures. Always paste a clean public URL or handle.",
  },
];

export default function GuidesPage() {
  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-100">
      <section className="mx-auto max-w-6xl px-3 pt-10 pb-4 sm:px-6 sm:pt-14">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/90 px-3 py-1 text-[11px] font-medium text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span>Help &amp; How-To</span>
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            How-To{" "}
            <span className="bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
              Guides
            </span>
          </h1>
          <p className="mt-2.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
            Clear walkthroughs for downloading via link, searching by username,
            and resolving common fetching issues.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
          {QUICK_GUIDES.map((guide) => (
            <div
              key={guide.title}
              className="rounded-2xl border border-zinc-800/90 bg-zinc-900/60 p-5"
            >
              <span className="text-[10px] font-bold tracking-wider text-amber-400">
                {guide.step}
              </span>
              <h2 className="mt-2 text-base font-bold text-white">{guide.title}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                {guide.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <HowItWorksSection />

      <div className="mx-auto max-w-6xl px-3 pb-12 text-center sm:px-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2 text-xs font-semibold text-zinc-200 transition hover:border-pink-500/40 hover:text-white"
        >
          <span>Explore More Articles on Blog</span>
          <span aria-hidden="true">-&gt;</span>
        </Link>
      </div>

      <SiteFooter />
    </main>
  );
}