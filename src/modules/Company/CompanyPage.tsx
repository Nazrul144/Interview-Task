"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Heart,
  Lightbulb,
  Rocket,
  Sparkles,
  Target,
  Users,
  Zap,
} from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Focus on what matters",
    description:
      "Great work starts with clarity. We help teams spend less time managing work and more time actually doing it.",
  },
  {
    icon: Sparkles,
    title: "Keep it beautifully simple",
    description:
      "Powerful doesn't have to mean complicated. Every part of Toxi is designed to feel intuitive from the first click.",
  },
  {
    icon: Users,
    title: "Built for teams",
    description:
      "Work is better when people work together. Toxi brings tasks, conversations, and progress into one shared space.",
  },
  {
    icon: Zap,
    title: "Move with momentum",
    description:
      "Plans change. Priorities shift. Toxi helps teams adapt quickly without losing sight of what matters.",
  },
];

const stats = [
  {
    value: "10K+",
    label: "teams using Toxi",
  },
  {
    value: "2.4M+",
    label: "tasks completed",
  },
  {
    value: "98%",
    label: "customer satisfaction",
  },
  {
    value: "24/7",
    label: "work, anywhere",
  },
];

export default function CompanyPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#0F0F14]">
      {/* ========================================================= */}
      {/* HERO */}
      {/* ========================================================= */}

      <section className="relative px-6 pb-24 pt-24 sm:px-8 sm:pt-32">
        {/* Background glow */}
        <div className="pointer-events-none absolute left-1/2 top-[-220px] -z-10 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[#6C5CE7]/8 blur-3xl" />

        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#6C5CE7]/15 bg-[#6C5CE7]/5 px-3.5 py-1.5 text-xs font-medium text-[#6C5CE7]">
                <Sparkles className="h-3.5 w-3.5" />
                About Toxi
              </div>

              <h1 className="mt-6 max-w-2xl text-4xl font-bold leading-[1.06] tracking-[-0.045em] sm:text-6xl">
                Work should feel{" "}
                <span className="text-[#6C5CE7]">simpler.</span>
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-7 text-[#0F0F14]/50 sm:text-base">
                Toxi exists to help teams spend less time organizing work and
                more time doing meaningful things. We&apos;re building a
                calmer, smarter way for modern teams to get things done.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/demo"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#6C5CE7] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(108,92,231,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5d4ed0] hover:shadow-[0_15px_35px_rgba(108,92,231,0.3)]"
                >
                  See Toxi in action

                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>

                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full border border-black/10 px-5 py-3 text-sm font-medium text-[#0F0F14]/70 transition-all hover:border-[#6C5CE7]/30 hover:bg-[#6C5CE7]/5 hover:text-[#6C5CE7]"
                >
                  Talk to us

                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Right visual */}
            <div className="relative">
              <div className="relative mx-auto max-w-md">
                {/* Main card */}
                <div className="relative overflow-hidden rounded-[30px] border border-black/[0.06] bg-[#fafaff] p-5 shadow-[0_30px_100px_rgba(15,15,20,0.1)]">
                  <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#6C5CE7]/15 blur-3xl" />

                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#0F0F14]/30">
                          Today&apos;s focus
                        </p>

                        <h3 className="mt-1 text-lg font-semibold">
                          Make progress.
                        </h3>
                      </div>

                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6C5CE7] text-white shadow-lg shadow-[#6C5CE7]/20">
                        <Sparkles className="h-5 w-5" />
                      </div>
                    </div>

                    {/* Progress */}
                    <div className="mt-7 rounded-2xl bg-white p-4 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-[#0F0F14]/60">
                          Weekly progress
                        </span>

                        <span className="text-xs font-semibold text-[#6C5CE7]">
                          82%
                        </span>
                      </div>

                      <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#6C5CE7]/10">
                        <div className="h-full w-[82%] rounded-full bg-[#6C5CE7]" />
                      </div>
                    </div>

                    {/* Tasks */}
                    <div className="mt-3 space-y-2">
                      {[
                        "Finalize homepage",
                        "Review client proposal",
                        "Team product meeting",
                      ].map((task, index) => (
                        <div
                          key={task}
                          className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-sm"
                        >
                          <div
                            className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                              index === 0
                                ? "bg-emerald-50 text-emerald-500"
                                : "bg-[#f3f1ff] text-[#6C5CE7]"
                            }`}
                          >
                            {index === 0 ? (
                              <CheckCircle2 className="h-4 w-4" />
                            ) : (
                              <div className="h-2 w-2 rounded-full bg-current" />
                            )}
                          </div>

                          <span className="flex-1 text-xs font-medium text-[#0F0F14]/65">
                            {task}
                          </span>

                          <span className="text-[10px] text-[#0F0F14]/30">
                            {index === 0 ? "Done" : "Today"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Floating card */}
                <div className="absolute -bottom-6 -left-8 hidden w-48 rounded-2xl border border-black/[0.06] bg-white p-4 shadow-[0_20px_50px_rgba(15,15,20,0.12)] sm:block">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500">
                      <Zap className="h-4 w-4" />
                    </div>

                    <div>
                      <p className="text-[10px] text-[#0F0F14]/35">
                        Productivity
                      </p>
                      <p className="text-sm font-semibold">+24%</p>
                    </div>
                  </div>
                </div>

                {/* Purple decoration */}
                <div className="absolute -right-6 -top-6 -z-10 h-24 w-24 rounded-full bg-[#6C5CE7]/20 blur-2xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* STATS */}
      {/* ========================================================= */}

      <section className="border-y border-black/[0.05] bg-[#fafafa] px-6 py-10 sm:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 sm:grid-cols-4 sm:divide-x sm:divide-black/[0.06]">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center sm:px-6"
            >
              <p className="text-2xl font-bold tracking-tight sm:text-3xl">
                {stat.value}
              </p>

              <p className="mt-1 text-xs text-[#0F0F14]/40">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================= */}
      {/* STORY */}
      {/* ========================================================= */}

      <section className="px-6 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6C5CE7]">
                Why we started
              </p>

              <h2 className="mt-4 max-w-lg text-3xl font-bold leading-tight tracking-[-0.035em] sm:text-4xl">
                The tools for work shouldn&apos;t become the work.
              </h2>
            </div>

            <div className="space-y-5 text-sm leading-7 text-[#0F0F14]/50">
              <p>
                We noticed something strange about modern work. Teams had
                more tools than ever, but somehow staying organized felt
                harder.
              </p>

              <p>
                Tasks lived in one place. Conversations lived somewhere else.
                Deadlines were hidden in calendars, and important information
                disappeared inside endless threads.
              </p>

              <p>
                So we started Toxi with a simple idea:{" "}
                <span className="font-medium text-[#0F0F14]">
                  what if managing work felt as natural as doing it?
                </span>
              </p>

              <p>
                Today, we&apos;re building a workspace where teams can plan,
                focus, collaborate, and understand their progress without
                fighting their tools.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* MISSION */}
      {/* ========================================================= */}

      <section className="px-6 pb-24 sm:px-8 sm:pb-32">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-[#0F0F14] px-7 py-14 text-white sm:px-14 sm:py-20">
          {/* Glows */}
          <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-[#6C5CE7]/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-purple-500/20 blur-3xl" />

          <div className="relative mx-auto max-w-3xl text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/10">
              <Heart className="h-5 w-5 text-[#a59bf4]" />
            </div>

            <p className="mt-7 text-xs font-medium uppercase tracking-[0.2em] text-white/40">
              Our mission
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-[-0.03em] sm:text-5xl">
              Give every team more time{" "}
              <span className="text-[#9589f5]">to do great work.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/45 sm:text-base">
              We believe technology should remove friction, not create more
              of it. Toxi is designed to give people clarity, confidence,
              and the freedom to focus on work that actually matters.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* VALUES */}
      {/* ========================================================= */}

      <section className="bg-[#f8f8fb] px-6 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6C5CE7]">
              What we believe
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-[-0.035em] sm:text-4xl">
              Principles behind the product.
            </h2>

            <p className="mt-4 text-sm leading-6 text-[#0F0F14]/45">
              These ideas guide how we build Toxi, make decisions, and think
              about the future of work.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="group rounded-[24px] border border-black/[0.06] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#6C5CE7]/20 hover:shadow-[0_20px_50px_rgba(15,15,20,0.06)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f3f1ff] text-[#6C5CE7] transition-all duration-300 group-hover:bg-[#6C5CE7] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 text-base font-semibold">
                    {value.title}
                  </h3>

                  <p className="mt-2 max-w-md text-sm leading-6 text-[#0F0F14]/45">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* TEAM */}
      {/* ========================================================= */}

      <section className="px-6 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            {/* Left */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6C5CE7]">
                Built by people
              </p>

              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-[-0.035em] sm:text-4xl">
                Small team.
                <br />
                Big ambition.
              </h2>

              <p className="mt-5 max-w-md text-sm leading-7 text-[#0F0F14]/45">
                We&apos;re a group of designers, engineers, and builders who
                care deeply about making software that feels genuinely good
                to use.
              </p>

              <Link
                href="/careers"
                className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#6C5CE7]"
              >
                Join our team

                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Team visual */}
            <div className="relative">
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                {[
                  {
                    name: "Product",
                    initials: "PD",
                  },
                  {
                    name: "Engineering",
                    initials: "EN",
                  },
                  {
                    name: "Design",
                    initials: "DS",
                  },
                  {
                    name: "Marketing",
                    initials: "MK",
                  },
                  {
                    name: "Growth",
                    initials: "GR",
                  },
                  {
                    name: "Support",
                    initials: "SU",
                  },
                ].map((person, index) => (
                  <div
                    key={person.name}
                    className={`group aspect-square overflow-hidden rounded-[22px] border border-black/[0.06] bg-gradient-to-br from-[#f4f2ff] to-[#fafafa] p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                      index === 1 || index === 4
                        ? "mt-5"
                        : ""
                    }`}
                  >
                    <div className="flex h-full flex-col justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xs font-bold text-[#6C5CE7] shadow-sm">
                        {person.initials}
                      </div>

                      <div>
                        <p className="text-xs font-semibold">
                          {person.name}
                        </p>

                        <p className="mt-1 text-[10px] text-[#0F0F14]/35">
                          Team
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pointer-events-none absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-[#6C5CE7]/10 blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* FINAL CTA */}
      {/* ========================================================= */}

      <section className="px-6 pb-24 sm:px-8">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[30px] bg-gradient-to-br from-[#6C5CE7] to-[#806ff2] px-7 py-12 text-white sm:px-12 sm:py-14">
          <div className="pointer-events-none absolute -right-24 -top-32 h-72 w-72 rounded-full bg-white/15 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-white/65">
                <Lightbulb className="h-3.5 w-3.5" />
                Ready to simplify your work?
              </div>

              <h2 className="mt-3 max-w-xl text-2xl font-bold tracking-tight sm:text-3xl">
                Let&apos;s build a better way to work.
              </h2>

              <p className="mt-2 max-w-lg text-sm leading-6 text-white/60">
                Bring your team together and start making progress with Toxi.
              </p>
            </div>

            <Link
              href="/demo"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#6C5CE7] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            >
              Get started

              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}