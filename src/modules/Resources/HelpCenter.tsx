"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  FileText,
  MessageCircle,
  Search,
  Settings,
  Sparkles,
  Users,
} from "lucide-react";

const categories = [
  {
    title: "Getting started",
    text: "Learn the basics and set up your workspace.",
    articles: "12 articles",
    icon: Sparkles,
  },
  {
    title: "Account & settings",
    text: "Manage your profile, preferences, and account.",
    articles: "18 articles",
    icon: Settings,
  },
  {
    title: "Projects & tasks",
    text: "Create, organize, and manage your work.",
    articles: "24 articles",
    icon: CheckCircle2,
  },
  {
    title: "Team collaboration",
    text: "Invite members and work together effectively.",
    articles: "16 articles",
    icon: Users,
  },
];

export default function HelpCenter() {
  return (
    <section className="relative overflow-hidden bg-[#fafafd] px-6 py-24 sm:px-8 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-[#6C5CE7]/10 blur-3xl" />

      <div className="mx-auto max-w-6xl">
        {/* Hero */}
        <div className="relative overflow-hidden rounded-[32px] bg-[#0F0F14] px-6 py-14 text-center shadow-[0_25px_80px_rgba(15,15,20,0.12)] sm:px-10 sm:py-16">
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#6C5CE7]/30 blur-3xl" />
          <div className="absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-[#6C5CE7]/20 blur-3xl" />

          <div className="relative">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-semibold text-white/60">
              <CircleHelp className="h-3.5 w-3.5 text-[#9b91f5]" />
              Help center
            </span>

            <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-bold leading-tight tracking-[-0.04em] text-white sm:text-4xl">
              How can we{" "}
              <span className="text-[#9b91f5]">help you?</span>
            </h2>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-white/40">
              Find answers, learn how things work, or get help from our
              support team.
            </p>

            {/* Search */}
            <div className="mx-auto mt-8 flex max-w-xl items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-2 backdrop-blur-md">
              <Search className="ml-3 h-4 w-4 shrink-0 text-white/30" />

              <span className="flex-1 text-left text-xs text-white/25">
                Search articles, guides, and answers...
              </span>

              <button className="rounded-xl bg-[#6C5CE7] px-4 py-2.5 text-[10px] font-semibold text-white transition hover:bg-[#7b6ff0]">
                Search
              </button>
            </div>

            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {["Getting started", "Tasks", "AI productivity", "Billing"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[9px] text-white/40"
                  >
                    {item}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="mt-12">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.15em] text-[#6C5CE7]">
                Browse by topic
              </p>

              <h3 className="mt-2 text-xl font-bold tracking-[-0.03em] text-[#0F0F14]">
                What do you need help with?
              </h3>
            </div>

            <BookOpen className="hidden h-5 w-5 text-[#0F0F14]/15 sm:block" />
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <Link
                  key={category.title}
                  href="/help"
                  className="group rounded-[22px] border border-black/[0.06] bg-white p-5 transition-all hover:-translate-y-1 hover:border-[#6C5CE7]/20 hover:shadow-[0_20px_50px_rgba(15,15,20,0.07)]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6C5CE7]/10 text-[#6C5CE7]">
                      <Icon className="h-4 w-4" />
                    </div>

                    <ArrowUpRight className="h-4 w-4 text-[#0F0F14]/15 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>

                  <h4 className="mt-5 text-sm font-bold text-[#0F0F14]">
                    {category.title}
                  </h4>

                  <p className="mt-2 text-[10px] leading-5 text-[#0F0F14]/40">
                    {category.text}
                  </p>

                  <p className="mt-4 text-[9px] font-medium text-[#6C5CE7]">
                    {category.articles}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Popular Articles + Support */}
        <div className="mt-8 grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-[24px] border border-black/[0.06] bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[9px] uppercase tracking-[0.15em] text-[#0F0F14]/30">
                  Popular articles
                </p>

                <h3 className="mt-1 text-sm font-bold text-[#0F0F14]">
                  Frequently asked questions
                </h3>
              </div>

              <Link
                href="/help/articles"
                className="text-[9px] font-semibold text-[#6C5CE7]"
              >
                View all
              </Link>
            </div>

            <div className="mt-4 divide-y divide-black/[0.05]">
              {[
                "How do I create my first project?",
                "How can I invite my team members?",
                "How does AI productivity work?",
                "Can I customize my workspace?",
              ].map((article) => (
                <Link
                  key={article}
                  href="/help"
                  className="group flex items-center gap-3 py-3"
                >
                  <FileText className="h-3.5 w-3.5 shrink-0 text-[#6C5CE7]/50" />

                  <span className="flex-1 text-[10px] font-medium text-[#0F0F14]/60 group-hover:text-[#6C5CE7]">
                    {article}
                  </span>

                  <ChevronRight className="h-3.5 w-3.5 text-[#0F0F14]/15 transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>

          {/* Support */}
          <div className="relative overflow-hidden rounded-[24px] bg-[#f1efff] p-6">
            <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#6C5CE7]/10 blur-2xl" />

            <div className="relative">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6C5CE7] text-white shadow-lg shadow-[#6C5CE7]/20">
                <MessageCircle className="h-4 w-4" />
              </div>

              <h3 className="mt-5 text-lg font-bold tracking-[-0.03em] text-[#0F0F14]">
                Still need help?
              </h3>

              <p className="mt-2 text-[10px] leading-5 text-[#0F0F14]/40">
                Our support team is ready to help you solve any problem.
              </p>

              <Link
                href="/contact"
                className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[#0F0F14] px-4 py-2.5 text-[10px] font-semibold text-white transition hover:bg-[#6C5CE7]"
              >
                Contact support
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 flex items-center justify-center gap-2 text-[9px] text-[#0F0F14]/30">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
          Most questions answered in under 2 minutes
        </div>
      </div>
    </section>
  );
}