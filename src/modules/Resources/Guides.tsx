"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Clock3,
  Layers3,
  Play,
  Sparkles,
} from "lucide-react";

const guides = [
  {
    title: "The complete guide to productive teamwork",
    category: "Getting started",
    time: "12 min",
    level: "Beginner",
    progress: "80%",
  },
  {
    title: "Build a better project workflow",
    category: "Workflows",
    time: "9 min",
    level: "Intermediate",
    progress: "55%",
  },
  {
    title: "Master AI-powered productivity",
    category: "AI productivity",
    time: "15 min",
    level: "Advanced",
    progress: "35%",
  },
];

export default function Guides() {
  return (
    <section className="relative overflow-hidden bg-white px-6 py-24 sm:px-8 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[#6C5CE7]/5 blur-3xl" />

      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6C5CE7]/15 bg-[#6C5CE7]/5 px-3 py-1.5 text-xs font-semibold text-[#6C5CE7]">
              <BookOpen className="h-3.5 w-3.5" />
              Guides
            </span>

            <h2 className="mt-5 max-w-2xl text-3xl font-bold leading-tight tracking-[-0.04em] text-[#0F0F14] sm:text-4xl">
              Learn how to{" "}
              <span className="text-[#6C5CE7]">work smarter.</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#0F0F14]/45">
              Step-by-step guides to help you build better workflows, manage
              projects, and get more from your team's workspace.
            </p>
          </div>

          <Link
            href="/guides"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#6C5CE7]"
          >
            Explore all guides
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Main Guide */}
        <div className="mt-12 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Featured */}
          <Link
            href="/guides/productive-teamwork"
            className="group relative overflow-hidden rounded-[28px] bg-[#0F0F14] p-6 text-white shadow-[0_25px_70px_rgba(15,15,20,0.12)] sm:p-8"
          >
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#6C5CE7]/40 blur-3xl transition-transform duration-700 group-hover:scale-125" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[9px] font-medium text-white/60">
                  <Sparkles className="h-3 w-3 text-[#9b91f5]" />
                  Featured guide
                </span>

                <ArrowUpRight className="h-4 w-4 text-white/30 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>

              <h3 className="mt-12 max-w-lg text-2xl font-bold leading-tight tracking-[-0.035em] sm:text-3xl">
                The complete guide to productive teamwork
              </h3>

              <p className="mt-4 max-w-md text-xs leading-6 text-white/40">
                Learn how high-performing teams plan, communicate, collaborate,
                and keep projects moving without unnecessary meetings.
              </p>

              {/* Guide Meta */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <span className="flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-[9px] text-white/50">
                  <Clock3 className="h-3 w-3" />
                  12 min read
                </span>

                <span className="flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-[9px] text-white/50">
                  <Layers3 className="h-3 w-3" />
                  6 chapters
                </span>

                <span className="rounded-full bg-emerald-400/10 px-3 py-1.5 text-[9px] font-medium text-emerald-400">
                  Beginner
                </span>
              </div>

              {/* Chapters */}
              <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] uppercase tracking-[0.15em] text-white/30">
                    Guide progress
                  </span>

                  <span className="text-[10px] font-semibold text-[#9b91f5]">
                    80%
                  </span>
                </div>

                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[80%] rounded-full bg-[#6C5CE7]" />
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#6C5CE7]">
                    <Check className="h-3.5 w-3.5" />
                  </div>

                  <div>
                    <p className="text-[10px] font-medium">
                      Chapter 5 of 6 completed
                    </p>
                    <p className="mt-0.5 text-[8px] text-white/30">
                      You're almost there
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Link>

          {/* Guide List */}
          <div className="space-y-3">
            {guides.slice(1).map((guide, index) => (
              <Link
                key={guide.title}
                href="/guides"
                className="group block rounded-[24px] border border-black/[0.06] bg-[#f8f8fb] p-4 transition-all hover:-translate-y-1 hover:border-[#6C5CE7]/15 hover:bg-white hover:shadow-[0_20px_50px_rgba(15,15,20,0.07)]"
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                      index === 0
                        ? "bg-[#eeeafd] text-[#6C5CE7]"
                        : "bg-[#e9f7f1] text-emerald-500"
                    }`}
                  >
                    {index === 0 ? (
                      <Layers3 className="h-5 w-5" />
                    ) : (
                      <Sparkles className="h-5 w-5" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[9px] font-semibold text-[#6C5CE7]">
                        {guide.category}
                      </span>

                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#0F0F14]/20 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>

                    <h3 className="mt-2 text-sm font-bold leading-5 text-[#0F0F14]">
                      {guide.title}
                    </h3>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="flex items-center gap-1 text-[9px] text-[#0F0F14]/35">
                        <Clock3 className="h-3 w-3" />
                        {guide.time}
                      </span>

                      <span className="h-1 w-1 rounded-full bg-black/10" />

                      <span className="text-[9px] text-[#0F0F14]/35">
                        {guide.level}
                      </span>
                    </div>

                    {/* Progress */}
                    <div className="mt-4 flex items-center gap-2">
                      <div className="h-1 flex-1 overflow-hidden rounded-full bg-black/5">
                        <div
                          className="h-full rounded-full bg-[#6C5CE7]"
                          style={{ width: guide.progress }}
                        />
                      </div>

                      <span className="text-[8px] font-medium text-[#0F0F14]/30">
                        {guide.progress}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}

            {/* Quick Start */}
            <div className="relative overflow-hidden rounded-[24px] bg-[#f1efff] p-5">
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#6C5CE7]/10 blur-2xl" />

              <div className="relative flex items-center justify-between gap-4">
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#6C5CE7]">
                    Quick start
                  </p>

                  <h3 className="mt-2 text-sm font-bold text-[#0F0F14]">
                    New to Toxci?
                  </h3>

                  <p className="mt-1 max-w-xs text-[9px] leading-4 text-[#0F0F14]/40">
                    Learn the basics and get your workspace running in minutes.
                  </p>
                </div>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#6C5CE7] text-white shadow-lg shadow-[#6C5CE7]/20">
                  <Play className="ml-0.5 h-4 w-4 fill-current" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {[
            ["24+", "Step-by-step guides"],
            ["8 min", "Average reading time"],
            ["100%", "Practical & actionable"],
          ].map(([value, label]) => (
            <div
              key={label}
              className="rounded-2xl border border-black/[0.05] bg-[#fafafd] px-5 py-4"
            >
              <p className="text-lg font-bold tracking-tight text-[#0F0F14]">
                {value}
              </p>

              <p className="mt-1 text-[9px] text-[#0F0F14]/35">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}