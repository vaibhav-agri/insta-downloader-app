import Link from "next/link";
import { getAllPosts } from "@/lib/blog-data";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import React from "react";

export const metadata = {
  title: "Blog & Guides | Instagram Story Viewer",
  description: "Latest tips, guides, and tutorials for saving Instagram media.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Top Navbar */}
      {/* <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="text-lg font-bold tracking-tight text-white">
            Instagram{" "}
            <span className="bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
              Story Viewer
            </span>
          </Link>
          <Link
            href="/"
            className="rounded-full border border-zinc-800 bg-zinc-900 px-4 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white"
          >
            ← Back to Tool
          </Link>
        </div>
      </header> */}

      <SiteHeader/>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-8 sm:px-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-3 py-1 text-xs font-medium text-pink-400">
          BLOG & GUIDES
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Tips, Tutorials &{" "}
          <span className="bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
            Updates
          </span>
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-zinc-400 sm:text-base">
          Learn how to download Reels, view stories privately, and get the most
          out of our free Instagram tools.
        </p>
      </section>

      {/* Responsive Blog Grid */}
      <main className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6 transition duration-300 hover:-translate-y-1 hover:border-pink-500/40 hover:bg-zinc-900/80"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span className="rounded-full bg-pink-500/10 px-2.5 py-1 font-medium text-pink-400">
                    {post.category}
                  </span>
                  <span>{post.readTime}</span>
                </div>

                <h2 className="mt-4 text-lg font-bold text-white transition group-hover:text-pink-400">
                  {post.title}
                </h2>
                <p className="mt-2 line-clamp-3 text-sm text-zinc-400">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-zinc-800/80 pt-4 text-xs text-zinc-500">
                <span>{post.date}</span>
                <span className="font-semibold text-zinc-300 group-hover:text-white">
                  Read more →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <SiteFooter/>
    </div>
  );
}