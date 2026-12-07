import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/lib/blog-data";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import React from "react";

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const recentPosts = getAllPosts().filter((p) => p.slug !== post.slug);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Header */}
      {/* <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="text-lg font-bold tracking-tight text-white">
            Instagram{" "}
            <span className="bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
              Story Viewer
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/blog"
              className="text-xs font-medium text-zinc-400 transition hover:text-white"
            >
              All Posts
            </Link>
            <Link
              href="/"
              className="rounded-full bg-gradient-to-r from-amber-500 via-pink-500 to-purple-600 px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:opacity-90"
            >
              Open Tool
            </Link>
          </div>
        </div>
      </header> */}

      <SiteHeader/>

      {/* Main Content + Sidebar Grid */}
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Article Content (8 columns on desktop) */}
          <article className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
              <span className="rounded-full bg-pink-500/10 px-3 py-1 font-medium text-pink-400">
                {post.category}
              </span>
              <span>•</span>
              <span>{post.date}</span>
              <span>•</span>
              <span>{post.readTime}</span>
            </div>

            <h1 className="mt-4 text-2xl font-extrabold leading-tight text-white sm:text-4xl">
              {post.title}
            </h1>

            <p className="mt-4 text-base text-zinc-400 sm:text-lg">
              {post.excerpt}
            </p>

            <div className="my-8 h-px w-full bg-zinc-800/80" />

            <div className="space-y-8 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {post.content.map((section, idx) => (
                <section key={idx} className="space-y-3">
                  {section.heading && (
                    <h2 className="text-xl font-bold text-white sm:text-2xl">
                      {section.heading}
                    </h2>
                  )}
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </section>
              ))}
            </div>
          </article>

          {/* Right: Sticky Sidebar (4 columns on desktop) */}
          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-24">
              {/* CTA Box */}
              <div className="rounded-2xl border border-pink-500/30 bg-gradient-to-br from-zinc-900 via-zinc-900 to-pink-950/20 p-6">
                <h3 className="text-lg font-bold text-white">
                  Try Instagram Story Viewer
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  Download public Reels, Posts, and HD Profile Pictures in one
                  click — 100% free, no login required.
                </p>
                <Link
                  href="/"
                  className="mt-4 block w-full rounded-xl bg-gradient-to-r from-amber-500 via-pink-500 to-purple-600 py-2.5 text-center text-xs font-semibold text-white transition hover:opacity-90"
                >
                  Start Downloading →
                </Link>
              </div>

              {/* Recent Posts */}
              <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-300">
                  Recent Articles
                </h3>
                <div className="mt-4 space-y-4">
                  {recentPosts.map((recent) => (
                    <Link
                      key={recent.slug}
                      href={`/blog/${recent.slug}`}
                      className="group block border-b border-zinc-800/60 pb-3 last:border-none last:pb-0"
                    >
                      <span className="text-[11px] text-pink-400">
                        {recent.category}
                      </span>
                      <h4 className="mt-1 text-sm font-semibold text-zinc-200 transition group-hover:text-white">
                        {recent.title}
                      </h4>
                      <span className="mt-1 block text-[11px] text-zinc-500">
                        {recent.date} • {recent.readTime}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}