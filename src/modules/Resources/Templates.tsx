"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  LayoutTemplate,
  Users,
} from "lucide-react";

const templates = [
  {
    title: "Project Management",
    category: "Management",
    tasks: "24 tasks",
    icon: Briefcase,
  },
  {
    title: "Weekly Team Planning",
    category: "Teamwork",
    tasks: "12 tasks",
    icon: Users,
  },
  {
    title: "Content Calendar",
    category: "Marketing",
    tasks: "18 tasks",
    icon: CalendarDays,
  },
];

export default function Templates() {
  return (
    <section className="relative overflow-hidden bg-[#fafafd] px-6 py-24 sm:px-8 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-[#6C5CE7]/5 blur-3xl" />

      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6C5CE7]/15 bg-[#6C5CE7]/5 px-3 py-1.5 text-xs font-semibold text-[#6C5CE7]">
              <LayoutTemplate className="h-3.5 w-3.5" />
              Templates
            </span>

            <h2 className="mt-5 max-w-2xl text-3xl font-bold leading-tight tracking-[-0.04em] text-[#0F0F14] sm:text-4xl">
              Start faster with{" "}
              <span className="text-[#6C5CE7]">ready-made workflows.</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#0F0F14]/45">
              Skip the blank page. Choose a proven template and customize it
              around the way your team works.
            </p>
          </div>

          <Link
            href="/templates"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#6C5CE7]"
          >
            Browse all templates
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Template Grid */}
        <div className="mt-12 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
          {/* Featured Template */}
          <Link
            href="/templates/project-management"
            className="group overflow-hidden rounded-[28px] border border-black/[0.06] bg-white p-3 shadow-[0_20px_60px_rgba(15,15,20,0.05)] transition-all hover:-translate-y-1 hover:shadow-[0_25px_70px_rgba(15,15,20,0.1)]"
          >
            <div className="relative h-64 overflow-hidden rounded-[22px] bg-[#0F0F14] p-5 sm:h-72">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#6C5CE7]/40 blur-3xl" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white/10 px-3 py-1.5 text-[9px] font-medium text-white/60 backdrop-blur">
                    Most popular
                  </span>

                  <ArrowUpRight className="h-4 w-4 text-white/40 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>

                {/* Fake dashboard */}
                <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.07] p-3 backdrop-blur-md">
                  <div className="flex gap-2">
                    <div className="h-2 w-16 rounded-full bg-white/20" />
                    <div className="h-2 w-8 rounded-full bg-[#6C5CE7]" />
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {[1, 2, 3].map((item) => (
                      <div
                        key={item}
                        className="rounded-xl bg-white/[0.08] p-3"
                      >
                        <div className="h-2 w-10 rounded-full bg-white/20" />
                        <div className="mt-5 h-10 rounded-lg bg-white/[0.08]" />
                        <div className="mt-2 h-2 w-12 rounded-full bg-white/10" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#6C5CE7]/10 px-2.5 py-1 text-[9px] font-semibold text-[#6C5CE7]">
                  Management
                </span>

                <span className="text-[9px] text-[#0F0F14]/30">
                  24 tasks
                </span>
              </div>

              <h3 className="mt-3 text-xl font-bold tracking-[-0.03em] text-[#0F0F14]">
                Project Management
              </h3>

              <p className="mt-2 text-xs leading-5 text-[#0F0F14]/40">
                Everything you need to plan, organize, and deliver projects
                with your team.
              </p>

              <div className="mt-5 flex items-center gap-2 text-[10px] font-semibold text-[#6C5CE7]">
                Use this template
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </div>
          </Link>

          {/* Small Templates */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {templates.slice(1).map((template) => {
              const Icon = template.icon;

              return (
                <Link
                  key={template.title}
                  href="/templates"
                  className="group flex overflow-hidden rounded-[24px] border border-black/[0.06] bg-white p-3 transition-all hover:-translate-y-1 hover:border-[#6C5CE7]/15 hover:shadow-[0_20px_50px_rgba(15,15,20,0.07)]"
                >
                  <div className="flex w-32 shrink-0 items-center justify-center rounded-[18px] bg-[#f1efff]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#6C5CE7] shadow-sm">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-center p-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[9px] font-semibold text-[#6C5CE7]">
                        {template.category}
                      </span>

                      <ArrowUpRight className="h-3.5 w-3.5 text-[#0F0F14]/20 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>

                    <h3 className="mt-2 text-sm font-bold text-[#0F0F14]">
                      {template.title}
                    </h3>

                    <div className="mt-2 flex items-center gap-1.5 text-[9px] text-[#0F0F14]/30">
                      <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                      {template.tasks}
                      <span className="mx-1 h-1 w-1 rounded-full bg-black/10" />
                      Ready to use
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-black/[0.05] bg-white px-5 py-4 sm:flex-row">
          <div>
            <p className="text-xs font-semibold text-[#0F0F14]">
              Can't find what you need?
            </p>
            <p className="mt-1 text-[9px] text-[#0F0F14]/35">
              Create a custom workflow from scratch.
            </p>
          </div>

          <Link
            href="/templates/create"
            className="group inline-flex items-center gap-2 rounded-full bg-[#0F0F14] px-4 py-2.5 text-[10px] font-semibold text-white transition hover:bg-[#6C5CE7]"
          >
            Create a template
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}