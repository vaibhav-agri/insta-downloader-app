"use client";

import React from "react";

type ToolMode = "link" | "username";

interface HowItWorksSectionProps {
  onSelectMode?: (mode: ToolMode) => void;
}

const LINK_REEL_THUMB =
  "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80";

const PROFILE_MEDIA_ITEMS = [
  {
    label: "Post #01",
    badge: "POST",
    badgeClass: "text-amber-300",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=500&q=80",
    alt: "Coastal sunset photo post preview",
  },
  {
    label: "Reel #02",
    badge: "REEL",
    badgeClass: "text-pink-300",
    image:
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=500&q=80",
    alt: "Video camera reel thumbnail preview",
  },
  {
    label: "Avatar",
    badge: "DP HD",
    badgeClass: "text-purple-300",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80",
    alt: "Creator profile picture preview",
  },
];

export default function HowItWorksSection({ onSelectMode }: HowItWorksSectionProps) {
  const triggerTool = (mode: ToolMode) => {
    if (onSelectMode) {
      onSelectMode(mode);
    }

    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("switch-tool-mode", { detail: { mode } }));
      const target =
        document.getElementById("tools") ||
        document.querySelector("[data-tool-mode]");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative z-10 mx-auto max-w-6xl px-3 py-10 sm:px-6 sm:py-16"
    >
      {/* Section Header */}
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/90 px-3 py-1 text-[11px] font-medium text-zinc-300">
          <span className="h-2 w-2 rounded-full bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500" />
          Step-by-Step Guide
        </span>
        <h2
          id="how-it-works-heading"
          className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-4xl"
        >
          How to Download in{" "}
          <span className="bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
            Two Simple Ways
          </span>
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-base">
          Save public Reels and posts using a direct link, or look up any public
          @username to explore their profile, HD avatar, and recent media.
        </p>
      </div>

      <div className="mt-6 space-y-6 sm:mt-10 sm:space-y-8">
        {/* SECTION 1: Download Video / Reel via Link */}
        <article className="grid grid-cols-1 items-center gap-5 rounded-2xl border border-zinc-800/90 bg-zinc-900/60 p-4 backdrop-blur-sm sm:gap-8 sm:rounded-3xl sm:p-7 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-pink-500/30 bg-pink-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-pink-300">
              <span>01</span>
              <span>Link Downloader</span>
            </div>

            <h3 className="mt-2.5 text-xl font-bold tracking-tight text-white sm:mt-3 sm:text-3xl">
              Download Video &amp; Reels Using a Link
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
              Got a Reel, video, or post URL? Paste it into the{" "}
              <strong className="font-semibold text-zinc-200">Reel / Post Link</strong>{" "}
              tab and grab your media in seconds without logging in.
            </p>

            <ol className="mt-4 space-y-3 sm:mt-5 sm:space-y-3.5">
              <li className="flex items-start gap-2.5 sm:gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-[11px] font-bold text-white">
                  1
                </span>
                <div>
                  <p className="text-xs font-semibold text-white sm:text-sm">
                    Copy the Reel or Post URL
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                    Open Instagram, tap the Share or three-dot menu on any public
                    Reel or post, and select Copy Link.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-2.5 sm:gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-zinc-700 bg-zinc-800 text-[11px] font-bold text-amber-400">
                  2
                </span>
                <div>
                  <p className="text-xs font-semibold text-white sm:text-sm">
                    Paste Link &amp; Click Fetch Media
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                    Switch to the Reel / Post Link tab above, hit Paste, and click
                    Fetch Media to load the preview.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-2.5 sm:gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-zinc-700 bg-zinc-800 text-[11px] font-bold text-purple-400">
                  3
                </span>
                <div>
                  <p className="text-xs font-semibold text-white sm:text-sm">
                    Preview &amp; Save Video File
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                    Verify the media preview and click the download option to save
                    the video directly to your device.
                  </p>
                </div>
              </li>
            </ol>

            <div className="mt-5">
              <button
                type="button"
                onClick={() => triggerTool("link")}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 via-pink-500 to-purple-600 px-4 py-2 text-xs font-bold text-white shadow-lg transition hover:brightness-110 active:scale-[0.99]"
              >
                <span>Try Link Downloader</span>
                <span aria-hidden="true">-&gt;</span>
              </button>
            </div>
          </div>

          {/* Right Related Visual Card: Link-to-Video Flow */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 p-3.5 shadow-xl sm:p-5">
              <div className="flex items-center justify-between border-b border-zinc-800/90 pb-2.5">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 sm:text-[11px]">
                  Link Preview Flow
                </span>
                <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-400">
                  Public Reel Ready
                </span>
              </div>

              <div className="mt-3 rounded-xl border border-zinc-800 bg-zinc-900/90 p-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-[10px] text-zinc-300 sm:text-[11px]">
                    https://www.instagram.com/reel/Cx92kLmP4qR/
                  </span>
                  <span className="shrink-0 rounded-md bg-zinc-800 px-2 py-0.5 text-[10px] font-semibold text-amber-400">
                    Paste
                  </span>
                </div>
              </div>

              <div className="relative mt-3 h-44 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 sm:h-52">
                <img
                  src={LINK_REEL_THUMB}
                  alt="Sample Instagram Reel video thumbnail"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="h-full w-full object-cover opacity-75 transition duration-300 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/35 to-black/30" />

                <div className="relative z-10 flex h-full flex-col justify-between p-3">
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-black/75 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                      MP4 • HD 1080p
                    </span>
                    <span className="rounded-md bg-black/75 px-2 py-0.5 text-[10px] font-semibold text-pink-400 backdrop-blur-sm">
                      0:28 Reel
                    </span>
                  </div>

                  <div className="flex flex-col items-center justify-center text-center">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white shadow-lg">
                      <svg
                        className="ml-0.5 h-4 w-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                    <p className="mt-1.5 text-xs font-bold text-white">
                      Video Stream Extracted
                    </p>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border border-zinc-800/90 bg-zinc-950/85 px-2.5 py-1.5 text-[10px] backdrop-blur-sm">
                    <span className="text-zinc-300">No login needed</span>
                    <span className="font-bold text-amber-400">Save Video</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* SECTION 2: Fetch Profile & Posts via Username */}
        <article className="grid grid-cols-1 items-center gap-5 rounded-2xl border border-zinc-800/90 bg-zinc-900/60 p-4 backdrop-blur-sm sm:gap-8 sm:rounded-3xl sm:p-7 lg:grid-cols-12">
          {/* Left Related Visual Card on Desktop: Username & Thumbnail Cards */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 p-3.5 shadow-xl sm:p-5">
              <div className="flex items-center justify-between border-b border-zinc-800/90 pb-2.5">
                <span className="font-mono text-xs font-semibold text-white">
                  @creator.studio
                </span>
                <span className="rounded-full bg-purple-500/15 px-2 py-0.5 text-[10px] font-medium text-purple-300">
                  Public Profile
                </span>
              </div>

              <div className="mt-3 flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/90 p-2.5">
                <div className="h-10 w-10 shrink-0 rounded-full bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 p-[2px]">
                  <img
                    src={PROFILE_MEDIA_ITEMS[2].image}
                    alt="Creator Studio profile avatar"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-white">
                    Creator Studio Official
                  </p>
                  <p className="text-[10px] text-zinc-400 sm:text-[11px]">
                    148 Posts • HD Avatar &amp; Reels
                  </p>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2">
                {PROFILE_MEDIA_ITEMS.map((item) => (
                  <div
                    key={item.label}
                    className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900"
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-black/30" />

                    <div className="relative z-10 flex h-full flex-col justify-between p-1.5">
                      <span
                        className={`self-end rounded bg-black/75 px-1.5 py-0.5 text-[9px] font-bold backdrop-blur-sm ${item.badgeClass}`}
                      >
                        {item.badge}
                      </span>
                      <span className="text-[10px] font-semibold text-white">
                        {item.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex items-center justify-between rounded-lg border border-zinc-800/80 bg-zinc-900/60 px-2.5 py-1.5 text-[10px] sm:text-[11px]">
                <span className="text-zinc-400">Select any post or Reel</span>
                <span className="font-semibold text-pink-400">Download -&gt;</span>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-purple-300">
              <span>02</span>
              <span>Username &amp; Profile Explorer</span>
            </div>

            <h3 className="mt-2.5 text-xl font-bold tracking-tight text-white sm:mt-3 sm:text-3xl">
              Find &amp; Download Posts Using a Username
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
              Don&apos;t have a specific post link? Enter a public{" "}
              <strong className="font-semibold text-zinc-200">@username</strong> in
              the{" "}
              <strong className="font-semibold text-zinc-200">Username / Profile</strong>{" "}
              tab to browse profile details, HD avatar, and recent posts.
            </p>

            <ol className="mt-4 space-y-3 sm:mt-5 sm:space-y-3.5">
              <li className="flex items-start gap-2.5 sm:gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-[11px] font-bold text-white">
                  1
                </span>
                <div>
                  <p className="text-xs font-semibold text-white sm:text-sm">
                    Switch to Username / Profile Tab
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                    Select Username / Profile in the tool box above and type or tap a
                    public handle like @instagram or @natgeo.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-2.5 sm:gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-zinc-700 bg-zinc-800 text-[11px] font-bold text-amber-400">
                  2
                </span>
                <div>
                  <p className="text-xs font-semibold text-white sm:text-sm">
                    Load Profile &amp; Recent Posts
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                    Click Fetch Media to view the account&apos;s public profile info,
                    full-size avatar, and available posts or Reels.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-2.5 sm:gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-zinc-700 bg-zinc-800 text-[11px] font-bold text-purple-400">
                  3
                </span>
                <div>
                  <p className="text-xs font-semibold text-white sm:text-sm">
                    Pick a Post &amp; Download
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                    Choose the post, Reel, or profile picture you want from the
                    results and download it directly.
                  </p>
                </div>
              </li>
            </ol>

            <div className="mt-5">
              <button
                type="button"
                onClick={() => triggerTool("username")}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-bold text-white transition hover:border-pink-500/50 hover:bg-zinc-800 active:scale-[0.99]"
              >
                <span>Try Username Search</span>
                <span aria-hidden="true">-&gt;</span>
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}