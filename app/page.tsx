"use client";

import React, { useEffect, useRef, useState } from "react";
import SiteFooter from "@/components/SiteFooter";
import HowItWorksSection from "@/components/HowItWorksSection";

type Mode = "link" | "username";
type AppState = "idle" | "loading" | "error" | "success";

interface PostResult {
  kind: "post";
  title: string;
  caption?: string;
  hashtags?: string[];
  author: string;
  handle: string;
  thumbnail: string;
  downloadUrl: string;
  isVideo: boolean;
}

interface ProfileMediaItem {
  id: string;
  thumbnail: string;
  downloadUrl: string;
  title?: string;
  caption: string;
  hashtags?: string[];
  isVideo: boolean;
}

interface ProfileResult {
  kind: "profile";
  profile: {
    name: string;
    username: string;
    bio: string;
    avatar: string;
    followers: number | null;
    following: number | null;
    postsCount: number | null;
  };
  media: ProfileMediaItem[];
}

type ApiResult = PostResult | ProfileResult;

const INITIAL_VISIBLE_COUNT = 9;
const LOAD_MORE_STEP = 9;

const TRUST_FEATURES = [
  { title: "Private & Safe", sub: "Zero history stored", icon: "🔒" },
  { title: "No Login Needed", sub: "No account required", icon: "✓" },
  { title: "Fast & Light", sub: "Runs in your browser", icon: "⚡" },
  { title: "Free to Use", sub: "No card or signup", icon: "★" },
  { title: "Any Device", sub: "iOS, Android & PC", icon: "📱" },
];

const TOOLS_GRID = [
  {
    badge: "MOST POPULAR",
    badgeClass: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30",
    title: "Reels & Video Saver",
    desc: "Fetch and save public Instagram Reels and video clips in crisp MP4 quality directly to your device.",
    footer: "Direct MP4 Download",
    targetMode: "link" as Mode,
  },
  {
    badge: "FULL GRID",
    badgeClass: "bg-sky-500/15 text-sky-300 border-sky-500/30",
    title: "Feed Posts & Carousels",
    desc: "Grab high-resolution photos and multi-slide posts from any public profile without logging in.",
    footer: "Original High-Res JPG",
    targetMode: "link" as Mode,
  },
  {
    badge: "1080X1080 HD",
    badgeClass: "bg-pink-500/15 text-pink-300 border-pink-500/30",
    title: "Profile & DP Downloader",
    desc: "Search any public @username to view profile stats, bio, and save the full-size profile picture.",
    footer: "Original Size Avatar",
    targetMode: "username" as Mode,
  },
  {
    badge: "INSTANT FETCH",
    badgeClass: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    title: "Profile Reels Explorer",
    desc: "Browse a creator's public Reels grid in one clean view and pick exactly which clips to save.",
    footer: "Selective Downloads",
    targetMode: "username" as Mode,
  },
  {
    badge: "NO WATERMARK",
    badgeClass: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    title: "Clean Media Proxy",
    desc: "Built-in streaming proxy delivers files straight to your Downloads folder instead of opening dead tabs.",
    footer: "One-Click Save",
    targetMode: "link" as Mode,
  },
  {
    badge: "MOBILE READY",
    badgeClass: "bg-purple-500/15 text-purple-300 border-purple-500/30",
    title: "Cross-Device Access",
    desc: "Works smoothly on Chrome, Safari, and mobile browsers with zero app installations required.",
    footer: "iOS, Android & Desktop",
    targetMode: "link" as Mode,
  },
];

const USE_CASES = [
  {
    tag: "CREATORS & EDITORS",
    tagClass: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30",
    title: "Saving Reference Clips",
    desc: "Collect inspiration, transitions, and audio-visual references from public creators for your next edit.",
    pill: "Clean MP4 • Fast Fetch",
  },
  {
    tag: "SMALL BUSINESSES",
    tagClass: "bg-pink-500/15 text-pink-300 border-pink-500/30",
    title: "Archiving Brand Assets",
    desc: "Back up your own published Reels, product shots, and campaign posts in original quality anytime.",
    pill: "High-Res • Zero Hassle",
  },
  {
    tag: "NO ACCOUNT NEEDED",
    tagClass: "bg-sky-500/15 text-sky-300 border-sky-500/30",
    title: "Browsing Without Logging In",
    desc: "Check public profiles, bios, and recent Reels without needing to sign in or install the mobile app.",
    pill: "No Login • No Sign-up",
  },
  {
    tag: "OFFLINE VIEWING",
    tagClass: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    title: "Recipes, Workouts & Guides",
    desc: "Save useful tutorials, travel clips, and workout routines to your phone so you can watch them offline.",
    pill: "Saves Directly to Device",
  },
  {
    tag: "FOCUSED WORKFLOW",
    tagClass: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    title: "Skip Endless Scrolling",
    desc: "Grab the exact post or profile you came for in seconds on your desktop without getting pulled into feeds.",
    pill: "Quick Check • Zero Clutter",
  },
  {
    tag: "PRIVACY-FIRST",
    tagClass: "bg-rose-500/15 text-rose-300 border-rose-500/30",
    title: "Private by Design",
    desc: "Your searches stay in your browser session. We never ask for passwords, cookies, or personal details.",
    pill: "Zero Tracking • Secure",
  },
];

const GUIDES = [
  {
    tag: "QUICK GUIDE",
    tagClass: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    title: "How to Copy an Instagram Reel Link?",
    desc: "Tap the Share icon on any public Reel or Post, choose Copy Link, and paste it into Instagram Story Viewer above.",
    meta: "2 min read",
  },
  {
    tag: "HD QUALITY",
    tagClass: "bg-purple-500/15 text-purple-300 border-purple-500/30",
    title: "Downloading Full-Size Profile Pictures",
    desc: "Switch to Username / Profile mode, enter any public @handle, and click Download DP to save the HD avatar.",
    meta: "2 min read",
  },
  {
    tag: "PUBLIC VS PRIVATE",
    tagClass: "bg-sky-500/15 text-sky-300 border-sky-500/30",
    title: "Why Can't Private Accounts Be Fetched?",
    desc: "Instagram Story Viewer only accesses publicly available media. Private profiles are protected by Instagram privacy rules.",
    meta: "3 min read",
  },
  {
    tag: "TROUBLESHOOTING",
    tagClass: "bg-pink-500/15 text-pink-300 border-pink-500/30",
    title: "What If a Link Doesn't Load Immediately?",
    desc: "Make sure the URL starts with instagram.com/reel/ or /p/ and that the post hasn't been deleted or restricted.",
    meta: "3 min read",
  },
  {
    tag: "STORAGE",
    tagClass: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    title: "Where Do Saved Reels & Photos Go?",
    desc: "Files save straight to your browser's Downloads folder on PC/Mac or the Files/Downloads app on mobile.",
    meta: "1 min read",
  },
  {
    tag: "SAFE USAGE",
    tagClass: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30",
    title: "Respecting Creator Rights & Copyright",
    desc: "Always credit original creators when reposting and only download public media for personal or fair-use needs.",
    meta: "2 min read",
  },
];

function extractHashtagsFromText(text: string): string[] {
  if (!text) return [];
  const matches = text.match(/#[\w\u0900-\u097F]+/g) || [];
  const unique: string[] = [];
  for (const tag of matches) {
    if (!unique.some((t) => t.toLowerCase() === tag.toLowerCase())) {
      unique.push(tag);
    }
  }
  return unique;
}

function getDisplayTitle(item: { title?: string; caption?: string }, index: number): string {
  const explicitTitle = (item.title || "").trim();
  const isGeneric = /^post\s*\/\s*reel\s*#\d+$/i.test(explicitTitle) || /^instagram\s+(reel|post)\s*#\d+$/i.test(explicitTitle);

  if (explicitTitle && !isGeneric) {
    return explicitTitle;
  }

  const cap = (item.caption || "").trim();
  if (cap) {
    const firstLine =
      cap
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)[0] || cap;
    const withoutTags = firstLine.replace(/#[\w\u0900-\u097F]+/g, "").trim();
    const clean = withoutTags || firstLine;
    return clean.slice(0, 85) + (clean.length > 85 ? "..." : "");
  }

  return explicitTitle || `Post / Reel #${index + 1}`;
}

function RevealOnScroll({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [visible, setVisible] = useState(false);
  const [node, setNode] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [node]);

  return (
    <div
      ref={setNode}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function InstaDownloaderPage() {
  const [mode, setMode] = useState<Mode>("link");
  const [inputValue, setInputValue] = useState<string>("");
  const [uiState, setUiState] = useState<AppState>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [result, setResult] = useState<ApiResult | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE_COUNT);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const resultBoxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - doc.clientHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (doc.scrollTop / maxScroll) * 100)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (uiState === "idle") return;

    const timer = setTimeout(() => {
      const el =
        resultBoxRef.current || document.getElementById("fetch-result");
      if (el) {
        const headerOffset = 84;
        const topPos =
          el.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({
          top: Math.max(0, topPos),
          behavior: "smooth",
        });
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [uiState, result]);

  const triggerDownload = async (url: string, filename: string, idKey: string) => {
    if (!url) return;
    setDownloadingId(idKey);
    try {
      const proxyUrl = `/api/download?url=${encodeURIComponent(
        url
      )}&filename=${encodeURIComponent(filename)}`;
      const res = await fetch(proxyUrl);
      if (!res.ok) {
        window.open(url, "_blank", "noopener,noreferrer");
        return;
      }
      const blob = await res.blob();
      const disposition = res.headers.get("content-disposition") || "";
      const match = disposition.match(/filename="([^"]+)"/);
      const downloadName = match?.[1] || `${filename}.mp4`;

      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = downloadName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 3000);
    } catch {
      window.open(url, "_blank", "noopener,noreferrer");
    } finally {
      setDownloadingId(null);
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setInputValue(text);
        if (uiState === "error") setUiState("idle");
      }
    } catch {
      setErrorMessage("Clipboard access was blocked. Please paste manually using Ctrl+V.");
      setUiState("error");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();

    if (!trimmed) {
      setErrorMessage(
        mode === "link"
          ? "Please enter a valid Instagram Reel or Post link."
          : "Please enter a valid Instagram @username."
      );
      setUiState("error");
      return;
    }

    if (mode === "link" && !trimmed.toLowerCase().includes("instagram.com")) {
      setErrorMessage("Please enter a valid instagram.com Reel or Post URL.");
      setUiState("error");
      return;
    }

    setErrorMessage("");
    setResult(null);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
    setUiState("loading");

    try {
      const res = await fetch("/api/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, query: trimmed }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMessage(data?.error || "Failed to fetch media.");
        setUiState("error");
        return;
      }

      setResult(data as ApiResult);
      setVisibleCount(INITIAL_VISIBLE_COUNT);
      setUiState("success");
    } catch {
      setErrorMessage("Network error while connecting to backend API.");
      setUiState("error");
    }
  };

  const quickTryUsername = (handle: string) => {
    setMode("username");
    setInputValue(handle.replace(/^@/, ""));
    setErrorMessage("");
    setUiState("idle");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const jumpToTool = (targetMode: Mode) => {
    setMode(targetMode);
    setErrorMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const postTags =
    result?.kind === "post"
      ? result.hashtags && result.hashtags.length > 0
        ? result.hashtags
        : extractHashtagsFromText(`${result.title || ""} ${result.caption || ""}`)
      : [];

  const postFullCaption =
    result?.kind === "post"
      ? (result.caption || result.title || "").trim()
      : "";

  const profileMedia = result?.kind === "profile" ? result.media : [];
  const visibleProfileMedia = profileMedia.slice(0, visibleCount);
  const remainingCount = Math.max(0, profileMedia.length - visibleCount);

  return (
    <div
      style={{ backgroundColor: "#07070c", color: "#f4f4f5" }}
      className="relative min-h-screen flex flex-col font-sans overflow-x-clip selection:bg-pink-500 selection:text-white"
    >
      {/* SCROLL PROGRESS BAR */}
      <div className="fixed top-0 left-0 right-0 z-40 h-[3px] bg-transparent pointer-events-none">
        <div
          style={{ width: `${scrollProgress}%` }}
          className="h-full bg-gradient-to-r from-amber-400 via-pink-500 to-purple-600 transition-[width] duration-100"
        />
      </div>

      {/* ANIMATED BACKGROUND GRID & GRADIENT ORBS */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="bg-subtle-grid absolute inset-0" />
        <div className="animate-orb-1 absolute -top-32 left-1/4 h-[420px] w-[420px] rounded-full bg-pink-600/15 blur-[130px]" />
        <div className="animate-orb-2 absolute top-24 right-1/5 h-[420px] w-[420px] rounded-full bg-purple-600/15 blur-[130px]" />
        <div className="animate-orb-1 absolute bottom-20 left-1/3 h-[340px] w-[340px] rounded-full bg-amber-500/10 blur-[140px]" />
      </div>

      {/* MAIN */}
      <main className="relative z-10 flex-1">
        {/* CENTERED ANIMATED HERO BANNER */}
        <section className="mx-auto max-w-6xl px-4 pt-12 pb-10 sm:px-6 sm:pt-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-zinc-800 bg-zinc-900/90 px-4 py-1.5 text-xs font-medium text-zinc-300 shadow-lg">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Free Instagram Reels, Post &amp; Profile Downloader
            </div>

            <h1 className="animate-fade-up-delay-1 mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl leading-tight">
              Save Instagram Media{" "}
              <span className="animate-gradient-flow bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                Fast, Clean &amp; Free
              </span>
            </h1>

            <p className="animate-fade-up-delay-1 mx-auto mt-4 max-w-xl text-sm text-zinc-400 sm:text-base leading-relaxed">
              Paste any public Reel or Post link to download it directly, or enter an
              @username to preview their profile, HD avatar, and recent Reels.
            </p>

            {/* Centered Search Box with Animated Gradient Border */}
            <div className="animate-fade-up-delay-2 animate-gradient-flow mt-8 rounded-2xl bg-gradient-to-r from-amber-500/40 via-pink-500/45 to-purple-600/40 p-[1px] shadow-2xl shadow-black/60 text-left">
              <div className="rounded-2xl bg-zinc-900/95 p-3.5 backdrop-blur-md sm:p-5">
                <div className="grid grid-cols-2 gap-2 rounded-xl bg-zinc-950 p-1 mb-4 border border-zinc-800">
                  <button
                    type="button"
                    onClick={() => {
                      setMode("link");
                      setErrorMessage("");
                      setResult(null);
                      setUiState("idle");
                    }}
                    className={`rounded-lg py-2.5 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                      mode === "link"
                        ? "bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-md"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    Reel / Post Link
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setMode("username");
                      setErrorMessage("");
                      setResult(null);
                      setUiState("idle");
                    }}
                    className={`rounded-lg py-2.5 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                      mode === "username"
                        ? "bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-md"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    Username / Profile
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 sm:flex-row">
                  <div className="relative flex flex-1 items-center">
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => {
                        setInputValue(e.target.value);
                        if (uiState === "error") setUiState("idle");
                      }}
                      placeholder={
                        mode === "link"
                          ? "Paste Instagram Reel or Post URL..."
                          : "Enter @username (e.g. agrivaibhav)..."
                      }
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-950 py-3.5 pl-4 pr-20 text-sm text-white placeholder:text-zinc-500 focus:border-pink-500 focus:outline-none transition-colors"
                    />

                    {inputValue ? (
                      <button
                        type="button"
                        onClick={() => {
                          setInputValue("");
                          setResult(null);
                          setErrorMessage("");
                          setUiState("idle");
                        }}
                        className="absolute right-2 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-zinc-400 hover:bg-zinc-800 hover:text-white transition"
                      >
                        Clear
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handlePaste}
                        className="absolute right-2 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-zinc-700 transition"
                      >
                        Paste
                      </button>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={uiState === "loading"}
                    className="group/btn relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 via-pink-600 to-purple-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-pink-600/20 hover:-translate-y-0.5 hover:shadow-pink-500/35 active:translate-y-0 disabled:opacity-60 transition-all duration-200"
                  >
                    <span className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      {uiState === "loading" ? "Fetching..." : "Fetch Media"}
                      {uiState !== "loading" && (
                        <span className="transition-transform duration-200 group-hover/btn:translate-x-1">
                          →
                        </span>
                      )}
                    </span>
                  </button>
                </form>

                {/* Quick Try Profiles */}
                <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <span className="text-[11px] text-zinc-500">Quick try:</span>
                  {["@agrivaibhav", "@instagram", "@cristiano", "@natgeo"].map((handle) => (
                    <button
                      key={handle}
                      type="button"
                      onClick={() => quickTryUsername(handle)}
                      className="rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1 text-[11px] font-medium text-zinc-300 hover:-translate-y-0.5 hover:border-pink-500/60 hover:text-white transition-all duration-200"
                    >
                      {handle}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* FETCHED OUTPUT / LOADING / ERROR RIGHT BELOW SEARCH BOX + AUTO SCROLL */}
          <div id="fetch-result" ref={resultBoxRef}>
            {/* LOADING */}
            {uiState === "loading" && (
              <div className="mx-auto mt-8 max-w-4xl rounded-2xl border border-zinc-800 bg-zinc-900/90 p-8 text-center">
                <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-pink-500/20 border-t-pink-500" />
                <p className="mt-3 text-sm font-semibold text-zinc-200">
                  Fetching live media from Instagram...
                </p>
              </div>
            )}

            {/* ERROR */}
            {uiState === "error" && (
              <div
                role="alert"
                className="mx-auto mt-8 max-w-4xl rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200"
              >
                <p className="font-bold text-red-300">Error</p>
                <p className="mt-1">{errorMessage}</p>
              </div>
            )}

            {/* SUCCESS: SINGLE POST / REEL WITH TITLE, FULL CAPTION & HASHTAGS */}
            {uiState === "success" && result?.kind === "post" && (
              <div className="animate-fade-up mx-auto mt-8 max-w-4xl overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/95 p-5 shadow-2xl">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
                  <div className="sm:col-span-5">
                    {result.thumbnail ? (
                      <img
                        src={result.thumbnail}
                        alt={getDisplayTitle(result, 0)}
                        className="aspect-square w-full rounded-xl object-cover bg-zinc-950 border border-zinc-800"
                      />
                    ) : (
                      <div className="flex aspect-square w-full items-center justify-center rounded-xl bg-zinc-950 text-xs text-zinc-500 border border-zinc-800">
                        No Preview Thumbnail
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col justify-between sm:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="text-base font-bold text-white">{result.author}</p>
                          <p className="text-xs font-medium text-pink-400">{result.handle}</p>
                        </div>
                        <span className="rounded-full border border-zinc-700 bg-zinc-950 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-zinc-300">
                          {result.isVideo ? "HD REEL / VIDEO" : "HD POST"}
                        </span>
                      </div>

                      {/* Video / Post Title */}
                      <h2 className="mt-3 text-lg font-extrabold text-white leading-snug">
                        {getDisplayTitle(result, 0)}
                      </h2>

                      {/* Caption Content */}
                      <div className="mt-3 rounded-xl bg-zinc-950 p-3.5 text-xs text-zinc-300 border border-zinc-800 leading-relaxed whitespace-pre-line">
                        {postFullCaption || "No caption description available for this media."}
                      </div>

                      {/* Hashtags List */}
                      {postTags.length > 0 && (
                        <div className="mt-3.5">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                            Hashtags ({postTags.length})
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {postTags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-pink-500/25 bg-pink-500/10 px-2.5 py-1 text-[11px] font-medium text-pink-300"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-5">
                      {result.downloadUrl ? (
                        <button
                          type="button"
                          disabled={downloadingId === "post-main"}
                          onClick={() =>
                            triggerDownload(
                              result.downloadUrl,
                              result.isVideo ? "instagram_reel" : "instagram_post",
                              "post-main"
                            )
                          }
                          className="flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-5 py-3.5 text-sm font-bold text-white hover:opacity-95 disabled:opacity-60 transition"
                        >
                          {downloadingId === "post-main"
                            ? "Downloading..."
                            : `Download ${result.isVideo ? "Video / Reel" : "Media"}`}
                        </button>
                      ) : (
                        <p className="text-xs text-amber-300 bg-amber-500/10 p-3 rounded-xl border border-amber-500/20">
                          Media URL not found in API response.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SUCCESS: PROFILE + 9 INITIAL POSTS + LOAD MORE + TITLE/CAPTION/HASHTAGS */}
            {uiState === "success" && result?.kind === "profile" && (
              <div className="animate-fade-up mx-auto mt-8 max-w-5xl space-y-5">
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/95 p-5 shadow-xl">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    {result.profile.avatar ? (
                      <img
                        src={result.profile.avatar}
                        alt={result.profile.username}
                        className="h-20 w-20 rounded-full object-cover border-2 border-pink-500/60"
                      />
                    ) : (
                      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-pink-500/20 text-xl font-bold text-pink-400">
                        {result.profile.name.charAt(0)}
                      </div>
                    )}

                    <div className="flex-1">
                      <h2 className="text-lg font-extrabold text-white">
                        {result.profile.name}
                      </h2>
                      <p className="text-xs font-medium text-pink-400">
                        {result.profile.username}
                      </p>
                      {result.profile.bio && (
                        <p className="mt-1.5 text-xs text-zinc-400 whitespace-pre-line">
                          {result.profile.bio}
                        </p>
                      )}
                      <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold text-zinc-300">
                        {result.profile.postsCount !== null && (
                          <span>Total Posts: {result.profile.postsCount}</span>
                        )}
                        {result.profile.followers !== null && (
                          <span>Followers: {result.profile.followers.toLocaleString()}</span>
                        )}
                        {result.profile.following !== null && (
                          <span>Following: {result.profile.following.toLocaleString()}</span>
                        )}
                      </div>
                    </div>

                    {result.profile.avatar && (
                      <button
                        type="button"
                        disabled={downloadingId === "profile-dp"}
                        onClick={() =>
                          triggerDownload(
                            result.profile.avatar,
                            `${result.profile.username.replace(/^@/, "")}_dp`,
                            "profile-dp"
                          )
                        }
                        className="rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-2.5 text-xs font-bold text-white hover:bg-zinc-700 text-center disabled:opacity-60 transition"
                      >
                        {downloadingId === "profile-dp" ? "Downloading..." : "Download DP"}
                      </button>
                    )}
                  </div>
                </div>

                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/95 p-5 shadow-xl">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <h3 className="text-sm font-bold text-white">
                      {result.profile.username} Media ({profileMedia.length} fetched) — Showing{" "}
                      {Math.min(visibleCount, profileMedia.length)} of {profileMedia.length}:
                    </h3>
                  </div>

                  {profileMedia.length === 0 ? (
                    <p className="text-xs text-zinc-400">
                      No media items found for this profile.
                    </p>
                  ) : (
                    <>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {visibleProfileMedia.map((item, idx) => {
                          const itemTitle = getDisplayTitle(item, idx);
                          const itemTags =
                            item.hashtags && item.hashtags.length > 0
                              ? item.hashtags
                              : extractHashtagsFromText(`${itemTitle} ${item.caption || ""}`);

                          return (
                            <div
                              key={item.id}
                              className="group flex flex-col justify-between rounded-xl border border-zinc-800 p-3.5 bg-zinc-950 hover:-translate-y-1 hover:border-pink-500/40 transition-all duration-200"
                            >
                              <div>
                                {item.thumbnail ? (
                                  <img
                                    src={item.thumbnail}
                                    alt={itemTitle}
                                    className="aspect-square w-full rounded-lg object-cover bg-zinc-900"
                                  />
                                ) : (
                                  <div className="flex aspect-square w-full items-center justify-center rounded-lg bg-zinc-900 text-xs text-zinc-500">
                                    No Preview
                                  </div>
                                )}

                                <h4 className="mt-3 text-xs font-bold text-white leading-snug">
                                  {itemTitle}
                                </h4>

                                {item.caption && (
                                  <p className="mt-1.5 line-clamp-3 text-[11px] text-zinc-400 leading-relaxed whitespace-pre-line">
                                    {item.caption}
                                  </p>
                                )}

                                {itemTags.length > 0 && (
                                  <div className="mt-2.5 flex flex-wrap gap-1">
                                    {itemTags.slice(0, 6).map((tag) => (
                                      <span
                                        key={tag}
                                        className="rounded-md bg-pink-500/10 border border-pink-500/20 px-2 py-0.5 text-[10px] font-medium text-pink-300"
                                      >
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>

                              {item.downloadUrl && (
                                <button
                                  type="button"
                                  disabled={downloadingId === item.id}
                                  onClick={() =>
                                    triggerDownload(
                                      item.downloadUrl,
                                      `${result.profile.username.replace(/^@/, "")}_${item.id}`,
                                      item.id
                                    )
                                  }
                                  className="mt-3.5 block w-full rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 py-2 text-center text-xs font-bold text-white hover:opacity-95 disabled:opacity-60 transition"
                                >
                                  {downloadingId === item.id
                                    ? "Downloading..."
                                    : `Download ${item.isVideo ? "Reel" : "Media"}`}
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {/* LOAD MORE / SHOW LESS CONTROLS */}
                      {profileMedia.length > INITIAL_VISIBLE_COUNT && (
                        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                          {remainingCount > 0 && (
                            <button
                              type="button"
                              onClick={() =>
                                setVisibleCount((prev) => prev + LOAD_MORE_STEP)
                              }
                              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 via-pink-600 to-purple-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg hover:opacity-95 transition"
                            >
                              <span>
                                Load More Posts ({remainingCount} more available)
                              </span>
                              <span>↓</span>
                            </button>
                          )}

                          {visibleCount > INITIAL_VISIBLE_COUNT && (
                            <button
                              type="button"
                              onClick={() => setVisibleCount(INITIAL_VISIBLE_COUNT)}
                              className="rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-300 hover:bg-zinc-800 hover:text-white transition"
                            >
                              Show First {INITIAL_VISIBLE_COUNT}
                            </button>
                          )}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* 5-Column Trust Bar */}
          <div className="animate-fade-up-delay-2 mt-10 grid grid-cols-2 gap-3 rounded-2xl border border-zinc-800/90 bg-zinc-900/80 p-4 backdrop-blur-md sm:grid-cols-5">
            {TRUST_FEATURES.map((f) => (
              <div
                key={f.title}
                className="group flex items-center gap-3 rounded-xl p-1 transition-colors hover:bg-white/[0.02]"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-sm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                  {f.icon}
                </div>
                <div>
                  <p className="text-xs font-bold text-white">{f.title}</p>
                  <p className="text-[11px] text-zinc-400">{f.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS SECTION */}
        <HowItWorksSection onSelectMode={(selectedMode) => jumpToTool(selectedMode)} />

        {/* SECTION 2: TOOLS GRID */}
        <section id="tools" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <RevealOnScroll>
            <div className="text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-3.5 py-1 text-[11px] font-semibold text-zinc-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                FREE INSTAGRAM TOOLS
              </span>
              <h2 className="mt-4 text-2xl font-extrabold text-white sm:text-4xl">
                Explore All Free Tools by{" "}
                <span className="bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                  Instagram Story Viewer
                </span>
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400">
                Everything you need to preview and save public Instagram Reels, posts, and profile pictures cleanly.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {TOOLS_GRID.map((tool) => (
                <div
                  key={tool.title}
                  className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-zinc-900/90 p-5 hover:-translate-y-1.5 hover:border-pink-500/50 hover:shadow-xl hover:shadow-pink-500/5 transition-all duration-300"
                >
                  <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-pink-400 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                        ✦
                      </span>
                      <span className={`rounded-md border px-2.5 py-0.5 text-[10px] font-bold ${tool.badgeClass}`}>
                        {tool.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-white">{tool.title}</h3>
                    <p className="mt-2 text-xs text-zinc-400 leading-relaxed">{tool.desc}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-zinc-800 pt-3.5 text-xs">
                    <button
                      type="button"
                      onClick={() => jumpToTool(tool.targetMode)}
                      className="inline-flex items-center gap-1 font-semibold text-pink-400 hover:text-pink-300 transition-colors"
                    >
                      <span>Open Tool</span>
                      <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                    </button>
                    <span className="text-[11px] text-zinc-500">{tool.footer}</span>
                  </div>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </section>

        {/* SECTION 3: USE CASES */}
        <section id="use-cases" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <RevealOnScroll>
            <div className="text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-3.5 py-1 text-[11px] font-semibold text-zinc-300">
                <span className="h-1.5 w-1.5 rounded-full bg-pink-500" />
                EVERYDAY USE CASES
              </span>
              <h2 className="mt-4 text-2xl font-extrabold text-white sm:text-4xl">
                Common Ways People Use{" "}
                <span className="bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                  Instagram Story Viewer
                </span>
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400">
                From saving inspiration and backing up your own content to quick offline viewing.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {USE_CASES.map((item) => (
                <div
                  key={item.title}
                  className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-zinc-900/90 p-5 hover:-translate-y-1.5 hover:border-purple-500/40 transition-all duration-300"
                >
                  <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-300 transition-transform duration-300 group-hover:scale-110">
                        ◈
                      </span>
                      <span className={`rounded-md border px-2.5 py-0.5 text-[10px] font-bold ${item.tagClass}`}>
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
                  </div>

                  <div className="mt-5 rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-[11px] font-medium text-zinc-300">
                    ● {item.pill}
                  </div>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </section>

        {/* SECTION 4: GUIDES & ANSWERS */}
        <section id="guides" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <RevealOnScroll>
            <div className="text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-3.5 py-1 text-[11px] font-semibold text-zinc-300">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                HELPFUL GUIDES &amp; ANSWERS
              </span>
              <h2 className="mt-4 text-2xl font-extrabold text-white sm:text-4xl">
                Everything You Need to Know About{" "}
                <span className="bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                  Saving Media
                </span>
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400">
                Clear, straightforward answers to common questions—without technical jargon.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {GUIDES.map((g) => (
                <div
                  key={g.title}
                  className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-zinc-900/90 p-5 hover:-translate-y-1.5 hover:border-amber-500/40 transition-all duration-300"
                >
                  <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div>
                    <span className={`inline-block rounded-md border px-2.5 py-0.5 text-[10px] font-bold ${g.tagClass}`}>
                      {g.tag}
                    </span>
                    <h3 className="mt-3.5 text-base font-bold text-white leading-snug">{g.title}</h3>
                    <p className="mt-2 text-xs text-zinc-400 leading-relaxed">{g.desc}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-zinc-800 pt-3.5 text-[11px] text-zinc-500">
                    <span>{g.meta}</span>
                    <button
                      type="button"
                      onClick={() => jumpToTool("link")}
                      className="inline-flex items-center gap-1 font-semibold text-zinc-200 hover:text-pink-400 transition-colors"
                    >
                      <span>Try Now</span>
                      <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/95 p-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-sm font-bold text-white">Ready to Download a Reel or Profile?</h3>
                <p className="mt-1 text-xs text-zinc-400">
                  Paste any public Instagram link or @username at the top to get started right away.
                </p>
              </div>
              <button
                type="button"
                onClick={() => jumpToTool("link")}
                className="shrink-0 rounded-xl bg-gradient-to-r from-amber-500 via-pink-600 to-purple-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg hover:-translate-y-0.5 hover:opacity-95 transition-all"
              >
                Start Downloading →
              </button>
            </div>
          </RevealOnScroll>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}