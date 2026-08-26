"use client";

import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock3,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";

const suggestions = [
  {
    title: "Prioritize client feedback",
    text: "High impact · Due today",
    score: "98%",
  },
  {
    title: "Move design review to 3 PM",
    text: "Better focus window detected",
    score: "92%",
  },
  {
    title: "Group similar tasks",
    text: "Save around 42 minutes",
    score: "87%",
  },
];

export default function AIProductivity() {
  return (
    <section className="relative overflow-hidden bg-white px-6 py-24 sm:px-8 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-[#6C5CE7]/5 blur-3xl" />

      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        {/* Content */}
        <div className="order-2 lg:order-1">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6C5CE7]/15 bg-[#6C5CE7]/5 px-3 py-1.5 text-xs font-semibold text-[#6C5CE7]">
            <Sparkles className="h-3.5 w-3.5" />
            AI productivity
          </span>

          <h2 className="mt-5 max-w-xl text-3xl font-bold leading-tight tracking-[-0.04em] text-[#0F0F14] sm:text-4xl">
            Work smarter with{" "}
            <span className="text-[#6C5CE7]">AI-powered decisions.</span>
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-7 text-[#0F0F14]/45">
            Let AI understand your workload, find bottlenecks, and suggest the
            next best action so your team can focus on meaningful work.
          </p>

          <div className="mt-8 space-y-3">
            {[
              "Automatically prioritize your most important work",
              "Get smart suggestions based on your workload",
              "Save time by eliminating repetitive decisions",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#6C5CE7]/10 text-[#6C5CE7]">
                  <Check className="h-3 w-3" />
                </div>

                <span className="text-sm text-[#0F0F14]/65">{item}</span>
              </div>
            ))}
          </div>

          <Link
            href="/features/ai-productivity"
            className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#6C5CE7]"
          >
            Explore AI productivity
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* AI Dashboard */}
        <div className="relative order-1 lg:order-2">
          <div className="rounded-[28px] border border-black/[0.06] bg-[#f8f8fb] p-3 shadow-[0_25px_80px_rgba(15,15,20,0.08)] sm:p-4">
            {/* Header */}
            <div className="rounded-2xl bg-[#0F0F14] p-5 text-white">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#6C5CE7]">
                      <Sparkles className="h-3.5 w-3.5" />
                    </div>

                    <span className="text-xs font-semibold">
                      AI productivity
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold">
                    Your day, optimized.
                  </h3>

                  <p className="mt-1 text-[10px] text-white/40">
                    3 recommendations based on your current workload
                  </p>
                </div>

                <span className="rounded-full bg-emerald-400/10 px-2 py-1 text-[9px] font-medium text-emerald-400">
                  AI Active
                </span>
              </div>

              {/* Productivity score */}
              <div className="mt-5 flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#6C5CE7]/15">
                  <div className="text-sm font-bold text-[#9b91f5]">86</div>
                  <svg className="absolute inset-0 h-12 w-12 -rotate-90">
                    <circle
                      cx="24"
                      cy="24"
                      r="21"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="text-white/10"
                    />
                    <circle
                      cx="24"
                      cy="24"
                      r="21"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeDasharray="132"
                      strokeDashoffset="18"
                      strokeLinecap="round"
                      className="text-[#6C5CE7]"
                    />
                  </svg>
                </div>

                <div>
                  <p className="text-[10px] text-white/40">
                    Productivity score
                  </p>
                  <div className="mt-1 flex items-center gap-1.5">
                    <TrendingUp className="h-3 w-3 text-emerald-400" />
                    <span className="text-xs font-semibold text-emerald-400">
                      +18.4%
                    </span>
                    <span className="text-[9px] text-white/30">
                      this week
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Suggestions */}
            <div className="mt-3 rounded-2xl bg-white p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.15em] text-[#0F0F14]/30">
                    Smart suggestions
                  </p>

                  <h3 className="mt-1 text-sm font-semibold">
                    Recommended for you
                  </h3>
                </div>

                <Zap className="h-4 w-4 text-[#6C5CE7]" />
              </div>

              <div className="mt-3 space-y-2">
                {suggestions.map((item) => (
                  <div
                    key={item.title}
                    className="group flex items-center gap-3 rounded-xl border border-black/[0.05] p-3 transition hover:border-[#6C5CE7]/20 hover:shadow-sm"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#6C5CE7]/10 text-[#6C5CE7]">
                      <Sparkles className="h-3.5 w-3.5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-semibold text-[#0F0F14]">
                        {item.title}
                      </p>

                      <p className="mt-1 flex items-center gap-1 text-[9px] text-[#0F0F14]/35">
                        <Clock3 className="h-3 w-3" />
                        {item.text}
                      </p>
                    </div>

                    <span className="rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-semibold text-emerald-600">
                      {item.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom stats */}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-2xl bg-white p-4">
                <p className="text-[9px] text-[#0F0F14]/35">
                  Time saved today
                </p>

                <p className="mt-1 text-lg font-bold text-[#0F0F14]">
                  1h 42m
                </p>
              </div>

              <div className="rounded-2xl bg-[#6C5CE7] p-4 text-white">
                <p className="text-[9px] text-white/50">Tasks optimized</p>

                <p className="mt-1 text-lg font-bold">24</p>
              </div>
            </div>
          </div>

          {/* Floating AI badge */}
          <div className="absolute -bottom-5 -right-5 hidden rounded-2xl border border-black/[0.06] bg-white p-3 shadow-[0_15px_40px_rgba(15,15,20,0.12)] sm:block">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#6C5CE7]/10 text-[#6C5CE7]">
                <Sparkles className="h-4 w-4" />
              </div>

              <div>
                <p className="text-[9px] text-[#0F0F14]/35">
                  AI recommendation
                </p>
                <p className="text-[10px] font-semibold">
                  Focus on high-impact tasks
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}