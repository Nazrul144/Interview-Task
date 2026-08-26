"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Sparkles,
} from "lucide-react";

const posts = [
  {
    title: "How AI is changing the way modern teams work",
    category: "Productivity",
    time: "6 min read",
    date: "Aug 21, 2026",
    featured: true,
  },
  {
    title: "7 simple ways to improve your team's workflow",
    category: "Workflows",
    time: "4 min read",
    date: "Aug 18, 2026",
  },
  {
    title: "Building a more focused and productive workspace",
    category: "Productivity",
    time: "5 min read",
    date: "Aug 14, 2026",
  },
];

export default function Blogs() {
  return (
    <section className="relative overflow-hidden bg-white px-6 py-24 sm:px-8 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-20 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-[#6C5CE7]/5 blur-3xl" />

      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6C5CE7]/15 bg-[#6C5CE7]/5 px-3 py-1.5 text-xs font-semibold text-[#6C5CE7]">
              <Sparkles className="h-3.5 w-3.5" />
              From the blog
            </span>

            <h2 className="mt-5 max-w-2xl text-3xl font-bold leading-tight tracking-[-0.04em] text-[#0F0F14] sm:text-4xl">
              Ideas to help your team{" "}
              <span className="text-[#6C5CE7]">work better.</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#0F0F14]/45">
              Practical ideas, productivity tips, and insights to help modern
              teams do their best work.
            </p>
          </div>

          <Link
            href="/blog"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#6C5CE7]"
          >
            View all articles
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Featured Blog */}
        <div className="mt-12 grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
          <Link
            href="/blog/ai-modern-teams"
            className="group overflow-hidden rounded-[28px] border border-black/[0.06] bg-[#f7f7fa] transition-all hover:-translate-y-1 hover:shadow-[0_25px_70px_rgba(15,15,20,0.1)]"
          >
            {/* Featured image */}
            <div className="relative h-64 overflow-hidden bg-[#0F0F14] sm:h-80">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#8b7ff5,transparent_35%),radial-gradient(circle_at_80%_70%,#6C5CE7,transparent_35%)] opacity-90" />

              <div className="absolute left-10 top-10 h-32 w-32 rounded-[28px] border border-white/10 bg-white/10 backdrop-blur-xl transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110" />

              <div className="absolute right-12 top-16 flex h-24 w-24 items-center justify-center rounded-full border border-white/10 bg-white/10 backdrop-blur-xl transition-transform duration-500 group-hover:-translate-y-3">
                <Sparkles className="h-8 w-8 text-white" />
              </div>

              <div className="absolute bottom-8 left-8 rounded-xl border border-white/10 bg-black/20 px-4 py-3 backdrop-blur-md">
                <p className="text-[9px] uppercase tracking-[0.2em] text-white/50">
                  Featured insight
                </p>
                <p className="mt-1 text-xs font-semibold text-white">
                  The future of productive teams
                </p>
              </div>
            </div>

            {/* Featured content */}
            <div className="p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-[#6C5CE7]/10 px-2.5 py-1 text-[9px] font-semibold text-[#6C5CE7]">
                  {posts[0].category}
                </span>

                <span className="flex items-center gap-1 text-[9px] text-[#0F0F14]/30">
                  <Clock3 className="h-3 w-3" />
                  {posts[0].time}
                </span>
              </div>

              <div className="mt-4 flex items-start justify-between gap-5">
                <div>
                  <h3 className="max-w-xl text-xl font-bold tracking-[-0.03em] text-[#0F0F14] sm:text-2xl">
                    {posts[0].title}
                  </h3>

                  <p className="mt-3 max-w-lg text-xs leading-6 text-[#0F0F14]/40">
                    Discover how intelligent tools can reduce busywork, improve
                    focus, and help teams spend more time on meaningful work.
                  </p>
                </div>

                <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F0F14] text-white transition-transform group-hover:rotate-45 sm:flex">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>

              <p className="mt-5 text-[9px] text-[#0F0F14]/30">
                {posts[0].date}
              </p>
            </div>
          </Link>

          {/* Smaller Posts */}
          <div className="space-y-5">
            {posts.slice(1).map((post, index) => (
              <Link
                key={post.title}
                href="/blog"
                className="group block overflow-hidden rounded-[24px] border border-black/[0.06] bg-white p-3 transition-all hover:-translate-y-1 hover:border-[#6C5CE7]/15 hover:shadow-[0_20px_50px_rgba(15,15,20,0.07)]"
              >
                {/* Thumbnail */}
                <div
                  className={`relative h-36 overflow-hidden rounded-[18px] ${
                    index === 0
                      ? "bg-[#eeeafd]"
                      : "bg-[#f1f3f7]"
                  }`}
                >
                  <div className="absolute left-8 top-7 h-20 w-28 rotate-[-6deg] rounded-xl bg-white shadow-xl transition-transform duration-500 group-hover:rotate-0 group-hover:scale-105" />

                  <div className="absolute right-8 bottom-5 h-14 w-20 rounded-lg bg-[#6C5CE7]/80 shadow-lg transition-transform duration-500 group-hover:-translate-y-2" />

                  <div className="absolute left-12 top-12 h-2 w-16 rounded-full bg-[#0F0F14]/10" />
                  <div className="absolute left-12 top-[4.5rem] h-2 w-10 rounded-full bg-[#0F0F14]/5" />
                </div>

                <div className="p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-semibold text-[#6C5CE7]">
                      {post.category}
                    </span>

                    <span className="flex items-center gap-1 text-[9px] text-[#0F0F14]/30">
                      <Clock3 className="h-3 w-3" />
                      {post.time}
                    </span>
                  </div>

                  <h3 className="mt-2 text-sm font-bold leading-5 tracking-[-0.02em] text-[#0F0F14] transition-colors group-hover:text-[#6C5CE7]">
                    {post.title}
                  </h3>

                  <p className="mt-3 text-[9px] text-[#0F0F14]/30">
                    {post.date}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-black/[0.05] bg-[#f8f8fb] px-5 py-4 sm:flex-row">
          <p className="text-xs text-[#0F0F14]/45">
            New productivity insights every week.
          </p>

          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 rounded-full bg-[#0F0F14] px-4 py-2.5 text-[10px] font-semibold text-white transition hover:bg-[#6C5CE7]"
          >
            Explore the blog
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}