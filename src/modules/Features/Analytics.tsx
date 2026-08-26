"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  TrendingUp,
  Users,
} from "lucide-react";

const stats = [
  {
    label: "Tasks completed",
    value: "1,284",
    change: "+18.4%",
  },
  {
    label: "Team productivity",
    value: "87.6%",
    change: "+12.8%",
  },
  {
    label: "Active projects",
    value: "24",
    change: "+4",
  },
];

const activity = [
  { day: "Mon", value: 48 },
  { day: "Tue", value: 65 },
  { day: "Wed", value: 52 },
  { day: "Thu", value: 78 },
  { day: "Fri", value: 91 },
  { day: "Sat", value: 70 },
  { day: "Sun", value: 84 },
];

export default function Analytics() {
  return (
    <section className="relative overflow-hidden bg-[#fafafa] px-6 py-24 sm:px-8 sm:py-32">
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#6C5CE7]/10 blur-3xl" />

      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Content */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#6C5CE7]/15 bg-[#6C5CE7]/5 px-3 py-1.5 text-xs font-semibold text-[#6C5CE7]">
              <BarChart3 className="h-3.5 w-3.5" />
              Smart analytics
            </span>

            <h2 className="mt-5 max-w-lg text-3xl font-bold leading-tight tracking-[-0.04em] text-[#0F0F14] sm:text-4xl">
              Understand your work.
              <br />
              <span className="text-[#6C5CE7]">
                Improve your momentum.
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-[#0F0F14]/45">
              Turn everyday activity into meaningful insights. See what your
              team is working on, where progress is happening, and what needs
              attention.
            </p>

            <div className="mt-7 space-y-3">
              {[
                "Track productivity in real time",
                "Understand team performance",
                "Identify bottlenecks before they grow",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#6C5CE7]/10 text-[#6C5CE7]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  </span>

                  <span className="text-sm text-[#0F0F14]/65">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/features/analytics"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#6C5CE7]"
            >
              Explore analytics
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Analytics Dashboard */}
          <div className="relative">
            <div className="rounded-[30px] border border-black/[0.06] bg-white p-3 shadow-[0_30px_90px_rgba(15,15,20,0.09)] sm:p-4">
              {/* Dashboard Header */}
              <div className="flex items-center justify-between px-2 py-2">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#0F0F14]/30">
                    Overview
                  </p>

                  <h3 className="mt-1 text-base font-semibold">
                    Team performance
                  </h3>
                </div>

                <button className="flex items-center gap-1.5 rounded-full border border-black/[0.07] px-3 py-1.5 text-[10px] font-medium text-[#0F0F14]/45">
                  Last 7 days
                </button>
              </div>

              {/* Stats */}
              <div className="mt-3 grid grid-cols-3 gap-2">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-black/[0.05] bg-[#fafafa] p-3"
                  >
                    <p className="text-[9px] leading-4 text-[#0F0F14]/35">
                      {stat.label}
                    </p>

                    <div className="mt-1 flex items-end justify-between gap-1">
                      <p className="text-sm font-bold tracking-tight">
                        {stat.value}
                      </p>

                      <span className="hidden text-[8px] font-semibold text-emerald-500 sm:block">
                        {stat.change}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Chart */}
              <div className="mt-3 rounded-2xl border border-black/[0.05] bg-white p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-medium text-[#0F0F14]/40">
                      Completed tasks
                    </p>

                    <div className="mt-1 flex items-center gap-2">
                      <span className="text-xl font-bold tracking-tight">
                        1,284
                      </span>

                      <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-semibold text-emerald-500">
                        <TrendingUp className="h-3 w-3" />
                        18.4%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Chart */}
                <div className="relative mt-6 h-44">
                  {/* Grid */}
                  <div className="absolute inset-0 flex flex-col justify-between">
                    {[1, 2, 3, 4].map((line) => (
                      <div
                        key={line}
                        className="border-t border-dashed border-black/[0.06]"
                      />
                    ))}
                  </div>

                  {/* Area */}
                  <svg
                    viewBox="0 0 700 180"
                    preserveAspectRatio="none"
                    className="absolute inset-0 h-full w-full overflow-visible"
                  >
                    <defs>
                      <linearGradient
                        id="analyticsGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#6C5CE7"
                          stopOpacity="0.22"
                        />
                        <stop
                          offset="100%"
                          stopColor="#6C5CE7"
                          stopOpacity="0"
                        />
                      </linearGradient>
                    </defs>

                    <path
                      d="M0 125 C50 112 65 100 105 108 C150 117 160 75 205 85 C250 95 275 110 315 72 C355 35 380 67 420 55 C465 42 485 78 525 62 C570 45 590 20 630 35 C655 43 680 28 700 18 L700 180 L0 180 Z"
                      fill="url(#analyticsGradient)"
                    />

                    <path
                      d="M0 125 C50 112 65 100 105 108 C150 117 160 75 205 85 C250 95 275 110 315 72 C355 35 380 67 420 55 C465 42 485 78 525 62 C570 45 590 20 630 35 C655 43 680 28 700 18"
                      fill="none"
                      stroke="#6C5CE7"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />

                    <circle
                      cx="700"
                      cy="18"
                      r="5"
                      fill="white"
                      stroke="#6C5CE7"
                      strokeWidth="3"
                    />
                  </svg>

                  {/* Days */}
                  <div className="absolute -bottom-5 left-0 right-0 flex justify-between">
                    {activity.map((item) => (
                      <span
                        key={item.day}
                        className="text-[9px] text-[#0F0F14]/30"
                      >
                        {item.day}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom cards */}
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="rounded-2xl bg-[#0F0F14] p-4 text-white">
                  <div className="flex items-center justify-between">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10">
                      <Users className="h-4 w-4 text-[#a49af5]" />
                    </div>

                    <ArrowUpRight className="h-3.5 w-3.5 text-white/30" />
                  </div>

                  <p className="mt-4 text-[9px] text-white/35">
                    Active members
                  </p>

                  <p className="mt-1 text-lg font-bold">48</p>
                </div>

                <div className="rounded-2xl bg-[#f3f1ff] p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-[#6C5CE7]">
                      <TrendingUp className="h-4 w-4" />
                    </div>

                    <span className="text-[9px] font-semibold text-emerald-500">
                      +24%
                    </span>
                  </div>

                  <p className="mt-4 text-[9px] text-[#0F0F14]/35">
                    Productivity
                  </p>

                  <p className="mt-1 text-lg font-bold">87.6%</p>
                </div>
              </div>
            </div>

            {/* Floating insight */}
            <div className="absolute -bottom-5 -right-5 hidden rounded-2xl border border-black/[0.06] bg-white p-3 shadow-[0_20px_50px_rgba(15,15,20,0.12)] sm:block">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500">
                  <TrendingUp className="h-4 w-4" />
                </div>

                <div>
                  <p className="text-[9px] text-[#0F0F14]/35">
                    Weekly insight
                  </p>

                  <p className="text-xs font-semibold">
                    Team is improving
                  </p>
                </div>
              </div>
            </div>

            {/* Purple glow */}
            <div className="pointer-events-none absolute -right-12 -top-12 -z-10 h-32 w-32 rounded-full bg-[#6C5CE7]/20 blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}