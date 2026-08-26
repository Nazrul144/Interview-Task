"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  MessageSquare,
  Play,
  Sparkles,
  Users,
} from "lucide-react";

const demos = [
  {
    title: "AI Productivity",
    description: "Let AI organize your work and help you focus on what matters.",
    icon: Bot,
    color: "bg-[#6C5CE7]",
  },
  {
    title: "Task Management",
    description: "Plan, prioritize, and track your team's work in one place.",
    icon: Check,
    color: "bg-emerald-500",
  },
  {
    title: "Team Collaboration",
    description: "Bring your team together with simple and powerful collaboration.",
    icon: Users,
    color: "bg-blue-500",
  },
  {
    title: "Analytics",
    description: "Understand your productivity with clear and actionable insights.",
    icon: BarChart3,
    color: "bg-orange-400",
  },
];

export default function Demos() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fafafd]">
      {/* Hero */}
      <section className="relative px-6 pb-20 pt-28 sm:px-8 sm:pt-36">
        <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-[#6C5CE7]/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#6C5CE7]/10 bg-white px-3 py-1.5 text-xs font-semibold text-[#6C5CE7] shadow-sm">
            <Play className="h-3 w-3 fill-current" />
            Product demos
          </span>

          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold leading-tight tracking-[-0.05em] text-[#0F0F14] sm:text-5xl lg:text-6xl">
            See how your work can become{" "}
            <span className="text-[#6C5CE7]">simpler.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#0F0F14]/45 sm:text-base">
            Explore the tools that help you plan projects, collaborate with
            your team, automate repetitive work, and improve productivity.
          </p>
        </div>

        {/* Main Demo */}
        <div className="relative mx-auto mt-16 max-w-5xl">
          <div className="rounded-[32px] border border-black/[0.06] bg-white p-3 shadow-[0_30px_100px_rgba(15,15,20,0.10)] sm:p-4">
            <div className="overflow-hidden rounded-[24px] bg-[#f8f8fb]">

              {/* Browser Header */}
              <div className="flex items-center gap-2 border-b border-black/[0.05] bg-white px-5 py-3">
                <span className="h-2 w-2 rounded-full bg-red-300" />
                <span className="h-2 w-2 rounded-full bg-amber-300" />
                <span className="h-2 w-2 rounded-full bg-emerald-300" />

                <div className="mx-auto hidden h-7 w-64 rounded-lg bg-[#f5f5f8] sm:block" />
              </div>

              <div className="grid min-h-[360px] lg:grid-cols-[180px_1fr]">

                {/* Sidebar */}
                <div className="hidden border-r border-black/[0.05] bg-white p-4 lg:block">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#6C5CE7]">
                      <Sparkles className="h-3.5 w-3.5 text-white" />
                    </div>

                    <span className="text-xs font-bold">Workspace</span>
                  </div>

                  <div className="mt-8 space-y-2">
                    {["Overview", "Tasks", "Projects", "Team", "Analytics"].map(
                      (item, index) => (
                        <div
                          key={item}
                          className={`rounded-lg px-3 py-2 text-[9px] ${
                            index === 0
                              ? "bg-[#6C5CE7]/10 font-semibold text-[#6C5CE7]"
                              : "text-black/35"
                          }`}
                        >
                          {item}
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* Dashboard */}
                <div className="p-5 sm:p-7">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.15em] text-black/25">
                        Overview
                      </p>

                      <h3 className="mt-1 text-lg font-bold text-[#0F0F14]">
                        Good morning, Nazrul
                      </h3>
                    </div>

                    <div className="hidden rounded-xl bg-[#6C5CE7] px-4 py-2 text-[9px] font-semibold text-white sm:block">
                      + New task
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="mt-6 grid grid-cols-3 gap-3">
                    {[
                      ["24", "Active tasks"],
                      ["86%", "Productivity"],
                      ["12", "Team members"],
                    ].map(([value, label]) => (
                      <div
                        key={label}
                        className="rounded-2xl border border-black/[0.05] bg-white p-4"
                      >
                        <p className="text-lg font-bold text-[#0F0F14]">
                          {value}
                        </p>

                        <p className="mt-1 text-[8px] text-black/30">
                          {label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Bottom Cards */}
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-black/[0.05] bg-white p-4">
                      <div className="flex items-center gap-2">
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#6C5CE7]/10">
                          <Bot className="h-3.5 w-3.5 text-[#6C5CE7]" />
                        </div>

                        <div>
                          <p className="text-[8px] text-black/30">
                            AI productivity
                          </p>

                          <p className="text-[10px] font-bold">
                            3 tasks optimized
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 h-2 rounded-full bg-[#6C5CE7]/10">
                        <div className="h-full w-[78%] rounded-full bg-[#6C5CE7]" />
                      </div>
                    </div>

                    <div className="rounded-2xl border border-black/[0.05] bg-white p-4">
                      <div className="flex items-center gap-2">
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50">
                          <MessageSquare className="h-3.5 w-3.5 text-blue-500" />
                        </div>

                        <div>
                          <p className="text-[8px] text-black/30">
                            Collaboration
                          </p>

                          <p className="text-[10px] font-bold">
                            8 new messages
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex -space-x-2">
                        {[1, 2, 3, 4].map((item) => (
                          <div
                            key={item}
                            className="h-6 w-6 rounded-full border-2 border-white bg-[#d9d5ff]"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Badge */}
          <div className="absolute -bottom-5 -right-3 hidden rounded-2xl border border-black/[0.06] bg-white px-4 py-3 shadow-[0_15px_40px_rgba(15,15,20,0.10)] sm:block">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span className="text-[9px] font-medium text-black/50">
                Live product preview
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Cards */}
      <section className="bg-white px-6 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold text-[#6C5CE7]">
                Explore the platform
              </p>

              <h2 className="mt-2 text-2xl font-bold tracking-[-0.04em] text-[#0F0F14] sm:text-3xl">
                See what you can accomplish.
              </h2>
            </div>

            <p className="max-w-sm text-xs leading-6 text-black/35">
              Explore each feature and discover how it can fit into your daily
              workflow.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {demos.map((demo) => {
              const Icon = demo.icon;

              return (
                <div
                  key={demo.title}
                  className="group rounded-[24px] border border-black/[0.06] bg-[#fafafd] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#6C5CE7]/15 hover:shadow-[0_15px_40px_rgba(15,15,20,0.07)]"
                >
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${demo.color} text-white`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>

                  <h3 className="mt-5 text-sm font-bold text-[#0F0F14]">
                    {demo.title}
                  </h3>

                  <p className="mt-2 text-[10px] leading-5 text-black/35">
                    {demo.description}
                  </p>

                  <Link
                    href="#"
                    className="group mt-5 inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#6C5CE7]"
                  >
                    Explore demo
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 sm:px-8">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-[32px] bg-[#6C5CE7] px-6 py-16 text-center shadow-[0_25px_70px_rgba(108,92,231,0.20)] sm:px-10">
          <Sparkles className="mx-auto h-6 w-6 text-white/70" />

          <h2 className="mt-5 text-3xl font-bold tracking-[-0.04em] text-white">
            Ready to experience it yourself?
          </h2>

          <p className="mx-auto mt-3 max-w-md text-xs leading-6 text-white/60">
            Create your workspace and start turning your ideas into progress.
          </p>

          <Link
            href="/register"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-semibold text-[#6C5CE7] transition hover:bg-white/90"
          >
            Get started free
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </main>
  );
}