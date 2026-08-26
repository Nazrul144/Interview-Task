"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronRight,
  Code2,
  FileText,
  Layers3,
  Search,
  Sparkles,
} from "lucide-react";

const sections = [
  {
    title: "Getting started",
    text: "Set up your workspace and learn the basics.",
    articles: "8 articles",
    icon: Sparkles,
  },
  {
    title: "Core concepts",
    text: "Understand projects, tasks, teams, and workflows.",
    articles: "14 articles",
    icon: Layers3,
  },
  {
    title: "API & integrations",
    text: "Connect your tools and build powerful workflows.",
    articles: "21 articles",
    icon: Code2,
  },
  {
    title: "Account & workspace",
    text: "Manage settings, permissions, and preferences.",
    articles: "11 articles",
    icon: BookOpen,
  },
];

const updates = [
  "Create your first workspace",
  "Understanding task automation",
  "Working with team permissions",
  "API authentication",
];

export default function Documentation() {
  return (
    <section className="relative overflow-hidden bg-white px-6 py-24 sm:px-8 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-[#6C5CE7]/5 blur-3xl" />

      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="relative overflow-hidden rounded-[32px] bg-[#0F0F14] px-6 py-14 text-white shadow-[0_25px_80px_rgba(15,15,20,0.12)] sm:px-10 sm:py-16">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#6C5CE7]/30 blur-3xl" />

          <div className="relative mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-semibold text-white/60">
              <FileText className="h-3.5 w-3.5 text-[#9b91f5]" />
              Documentation
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
              Everything you need to{" "}
              <span className="text-[#9b91f5]">build with Toxci.</span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/40">
              Explore guides, concepts, APIs, and integrations to get the most
              out of your workspace.
            </p>

            {/* Search */}
            <div className="mx-auto mt-8 flex max-w-xl items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-2 backdrop-blur-md">
              <Search className="ml-3 h-4 w-4 shrink-0 text-white/30" />

              <span className="flex-1 text-left text-xs text-white/25">
                Search the documentation...
              </span>

              <span className="hidden rounded-lg border border-white/10 px-2 py-1 text-[8px] text-white/25 sm:block">
                ⌘ K
              </span>
            </div>
          </div>
        </div>

        {/* Documentation Layout */}
        <div className="mt-10 grid gap-6 lg:grid-cols-[220px_1fr]">
          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-8">
              <p className="px-3 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#0F0F14]/30">
                Documentation
              </p>

              <nav className="mt-3 space-y-1">
                {[
                  "Overview",
                  "Getting started",
                  "Core concepts",
                  "API reference",
                  "Integrations",
                  "Account & settings",
                ].map((item, index) => (
                  <Link
                    key={item}
                    href="/docs"
                    className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-[10px] font-medium ${
                      index === 0
                        ? "bg-[#6C5CE7]/10 text-[#6C5CE7]"
                        : "text-[#0F0F14]/45 hover:bg-black/[0.03]"
                    }`}
                  >
                    {item}

                    {index === 0 && <ChevronRight className="h-3 w-3" />}
                  </Link>
                ))}
              </nav>

              <div className="mt-8 border-t border-black/[0.05] pt-6">
                <p className="px-3 text-[9px] uppercase tracking-[0.15em] text-[#0F0F14]/30">
                  Resources
                </p>

                <div className="mt-3 space-y-1">
                  <Link
                    href="/guides"
                    className="flex items-center gap-2 rounded-xl px-3 py-2 text-[10px] text-[#0F0F14]/45 hover:bg-black/[0.03]"
                  >
                    <BookOpen className="h-3 w-3" />
                    Guides
                  </Link>

                  <Link
                    href="/help"
                    className="flex items-center gap-2 rounded-xl px-3 py-2 text-[10px] text-[#0F0F14]/45 hover:bg-black/[0.03]"
                  >
                    <FileText className="h-3 w-3" />
                    Help center
                  </Link>
                </div>
              </div>
            </div>
          </aside>

          {/* Main */}
          <div>
            {/* Quick Start */}
            <Link
              href="/docs/getting-started"
              className="group relative block overflow-hidden rounded-[26px] bg-[#f1efff] p-6 sm:p-7"
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#6C5CE7]/10 blur-2xl" />

              <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div>
                  <span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#6C5CE7]">
                    Start here
                  </span>

                  <h3 className="mt-2 text-xl font-bold tracking-[-0.03em] text-[#0F0F14]">
                    Build your first workspace
                  </h3>

                  <p className="mt-2 max-w-lg text-[10px] leading-5 text-[#0F0F14]/40">
                    Follow the quick-start documentation and get your team up
                    and running in just a few minutes.
                  </p>
                </div>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#6C5CE7] text-white shadow-lg shadow-[#6C5CE7]/20 transition-transform group-hover:translate-x-1">
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>

            {/* Documentation Cards */}
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {sections.map((section) => {
                const Icon = section.icon;

                return (
                  <Link
                    key={section.title}
                    href="/docs"
                    className="group rounded-[22px] border border-black/[0.06] bg-white p-5 transition-all hover:-translate-y-1 hover:border-[#6C5CE7]/15 hover:shadow-[0_20px_50px_rgba(15,15,20,0.07)]"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6C5CE7]/10 text-[#6C5CE7]">
                        <Icon className="h-4 w-4" />
                      </div>

                      <ArrowUpRight className="h-4 w-4 text-[#0F0F14]/15 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>

                    <h3 className="mt-5 text-sm font-bold text-[#0F0F14]">
                      {section.title}
                    </h3>

                    <p className="mt-2 text-[10px] leading-5 text-[#0F0F14]/40">
                      {section.text}
                    </p>

                    <div className="mt-4 flex items-center gap-1.5 text-[9px] font-medium text-[#6C5CE7]">
                      <FileText className="h-3 w-3" />
                      {section.articles}
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Latest Documentation */}
            <div className="mt-5 rounded-[24px] border border-black/[0.06] bg-[#fafafd] p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.15em] text-[#0F0F14]/30">
                    Popular documentation
                  </p>

                  <h3 className="mt-1 text-sm font-bold text-[#0F0F14]">
                    Frequently visited
                  </h3>
                </div>

                <Code2 className="h-4 w-4 text-[#0F0F14]/15" />
              </div>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {updates.map((item, index) => (
                  <Link
                    key={item}
                    href="/docs"
                    className="group flex items-center gap-3 rounded-xl border border-black/[0.05] bg-white px-4 py-3"
                  >
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#f1efff] text-[9px] font-bold text-[#6C5CE7]">
                      0{index + 1}
                    </div>

                    <span className="flex-1 text-[10px] font-medium text-[#0F0F14]/55 group-hover:text-[#6C5CE7]">
                      {item}
                    </span>

                    <ChevronRight className="h-3.5 w-3.5 text-[#0F0F14]/15 transition-transform group-hover:translate-x-1" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="mt-5 flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#0F0F14] px-5 py-4 sm:flex-row">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#6C5CE7] text-white">
                  <Code2 className="h-3.5 w-3.5" />
                </div>

                <div>
                  <p className="text-[10px] font-semibold text-white">
                    Looking for the API reference?
                  </p>
                  <p className="mt-0.5 text-[8px] text-white/30">
                    Explore endpoints, authentication, and examples.
                  </p>
                </div>
              </div>

              <Link
                href="/docs/api"
                className="group inline-flex items-center gap-2 text-[9px] font-semibold text-[#9b91f5]"
              >
                View API docs
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Status */}
            <div className="mt-6 flex items-center justify-center gap-2 text-[9px] text-[#0F0F14]/30">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Documentation is up to date
              <Check className="h-3 w-3 text-emerald-500" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}