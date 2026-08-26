"use client";

import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Circle,
  Clock3,
  MoreHorizontal,
  Plus,
  Users,
} from "lucide-react";

const tasks = [
  {
    title: "Design homepage",
    status: "In progress",
    date: "Today",
    color: "bg-[#6C5CE7]",
  },
  {
    title: "Review client feedback",
    status: "Todo",
    date: "Tomorrow",
    color: "bg-amber-400",
  },
  {
    title: "Launch marketing page",
    status: "Completed",
    date: "Aug 28",
    color: "bg-emerald-500",
  },
];

export default function TaskManagement() {
  return (
    <section className="relative overflow-hidden bg-white px-6 py-24 sm:px-8 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-[#6C5CE7]/5 blur-3xl" />

      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        {/* Content */}
        <div>
          <span className="inline-flex rounded-full border border-[#6C5CE7]/15 bg-[#6C5CE7]/5 px-3 py-1.5 text-xs font-semibold text-[#6C5CE7]">
            Task management
          </span>

          <h2 className="mt-5 max-w-xl text-3xl font-bold leading-tight tracking-[-0.04em] text-[#0F0F14] sm:text-4xl">
            Turn busy work into{" "}
            <span className="text-[#6C5CE7]">clear progress.</span>
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-7 text-[#0F0F14]/45">
            Organize tasks, set priorities, track deadlines, and keep your
            entire team aligned from one simple workspace.
          </p>

          <div className="mt-8 space-y-3">
            {[
              "Create and assign tasks in seconds",
              "Track progress without endless meetings",
              "Keep deadlines and priorities visible",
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
            href="/features/tasks"
            className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#6C5CE7]"
          >
            Explore task management
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Task UI */}
        <div className="relative">
          <div className="rounded-[28px] border border-black/[0.06] bg-[#f8f8fb] p-3 shadow-[0_25px_80px_rgba(15,15,20,0.08)] sm:p-4">
            {/* Header */}
            <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.15em] text-[#0F0F14]/30">
                  My workspace
                </p>

                <h3 className="mt-0.5 text-sm font-semibold">
                  Product launch
                </h3>
              </div>

              <div className="flex items-center gap-1">
                <button className="flex h-8 w-8 items-center justify-center rounded-lg text-[#0F0F14]/35 hover:bg-black/5">
                  <Plus className="h-4 w-4" />
                </button>

                <button className="flex h-8 w-8 items-center justify-center rounded-lg text-[#0F0F14]/35 hover:bg-black/5">
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Filters */}
            <div className="mt-3 flex items-center gap-2 overflow-hidden">
              <span className="rounded-full bg-[#0F0F14] px-3 py-1.5 text-[10px] font-medium text-white">
                All tasks
              </span>

              <span className="rounded-full bg-white px-3 py-1.5 text-[10px] font-medium text-[#0F0F14]/40">
                Today
              </span>

              <span className="rounded-full bg-white px-3 py-1.5 text-[10px] font-medium text-[#0F0F14]/40">
                Upcoming
              </span>
            </div>

            {/* Tasks */}
            <div className="mt-3 space-y-2">
              {tasks.map((task) => (
                <div
                  key={task.title}
                  className="group rounded-2xl border border-black/[0.05] bg-white p-4 transition-all hover:border-[#6C5CE7]/20 hover:shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <button className="mt-0.5 shrink-0">
                      {task.status === "Completed" ? (
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white">
                          <Check className="h-3 w-3" />
                        </span>
                      ) : (
                        <Circle className="h-5 w-5 text-black/15" />
                      )}
                    </button>

                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-xs font-semibold ${
                          task.status === "Completed"
                            ? "text-[#0F0F14]/30 line-through"
                            : "text-[#0F0F14]"
                        }`}
                      >
                        {task.title}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span className="flex items-center gap-1 text-[10px] text-[#0F0F14]/35">
                          <CalendarDays className="h-3 w-3" />
                          {task.date}
                        </span>

                        <span className="h-1 w-1 rounded-full bg-black/10" />

                        <span className="flex items-center gap-1 text-[10px] text-[#0F0F14]/35">
                          <Clock3 className="h-3 w-3" />
                          {task.status}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`mt-1 h-2 w-2 shrink-0 rounded-full ${task.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom */}
            <div className="mt-3 flex items-center justify-between rounded-2xl bg-[#0F0F14] px-4 py-3">
              <div className="flex items-center gap-2">
                <Users className="h-3.5 w-3.5 text-white/40" />

                <span className="text-[10px] text-white/50">
                  6 team members
                </span>
              </div>

              <span className="text-[10px] font-medium text-[#9b91f5]">
                12 / 18 completed
              </span>
            </div>
          </div>

          {/* Floating progress card */}
          <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-black/[0.06] bg-white p-3 shadow-[0_15px_40px_rgba(15,15,20,0.12)] sm:block">
            <div className="flex items-center gap-3">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#f1efff]">
                <svg className="h-9 w-9 -rotate-90">
                  <circle
                    cx="18"
                    cy="18"
                    r="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    className="text-[#6C5CE7]/10"
                  />
                  <circle
                    cx="18"
                    cy="18"
                    r="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeDasharray="88"
                    strokeDashoffset="18"
                    strokeLinecap="round"
                    className="text-[#6C5CE7]"
                  />
                </svg>

                <span className="absolute text-[9px] font-bold text-[#6C5CE7]">
                  80
                </span>
              </div>

              <div>
                <p className="text-[10px] text-[#0F0F14]/35">
                  Project progress
                </p>
                <p className="text-xs font-semibold">80% complete</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}