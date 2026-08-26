"use client";

import Link from "next/link";
import {
  ArrowRight,
  Check,
  MessageCircle,
  MoreHorizontal,
  Paperclip,
  Send,
  Users,
} from "lucide-react";

const members = [
  { name: "Sarah", role: "Designer", color: "bg-pink-400" },
  { name: "Alex", role: "Developer", color: "bg-blue-400" },
  { name: "Maya", role: "Manager", color: "bg-emerald-400" },
];

export default function Collaboration() {
  return (
    <section className="relative overflow-hidden bg-white px-6 py-24 sm:px-8 sm:py-32">
      <div className="pointer-events-none absolute left-0 top-1/3 h-80 w-80 rounded-full bg-[#6C5CE7]/5 blur-3xl" />

      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        {/* Collaboration UI */}
        <div className="relative">
          <div className="rounded-[28px] border border-black/[0.06] bg-[#f8f8fb] p-3 shadow-[0_25px_80px_rgba(15,15,20,0.08)] sm:p-4">
            {/* Header */}
            <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6C5CE7]/10 text-[#6C5CE7]">
                  <Users className="h-4 w-4" />
                </div>

                <div>
                  <p className="text-xs font-semibold">Product launch</p>
                  <p className="mt-0.5 text-[9px] text-[#0F0F14]/35">
                    8 members · Active now
                  </p>
                </div>
              </div>

              <button className="flex h-8 w-8 items-center justify-center rounded-lg text-[#0F0F14]/35 hover:bg-black/5">
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </div>

            {/* Members */}
            <div className="mt-3 rounded-2xl bg-white p-4">
              <div className="flex items-center justify-between">
                <p className="text-[10px] uppercase tracking-[0.15em] text-[#0F0F14]/30">
                  Team members
                </p>

                <span className="text-[9px] font-medium text-[#6C5CE7]">
                  View team
                </span>
              </div>

              <div className="mt-4 flex items-center">
                {members.map((member, index) => (
                  <div
                    key={member.name}
                    className={`flex items-center gap-2 ${
                      index !== 0 ? "-ml-2" : ""
                    }`}
                  >
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-[9px] font-bold text-white ${member.color}`}
                    >
                      {member.name[0]}
                    </div>
                  </div>
                ))}

                <div className="ml-2 flex h-9 w-9 items-center justify-center rounded-full border border-black/5 bg-[#f8f8fb] text-[9px] font-semibold text-[#0F0F14]/40">
                  +5
                </div>

                <div className="ml-auto flex items-center gap-1.5 text-[9px] text-emerald-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  6 online
                </div>
              </div>
            </div>

            {/* Activity */}
            <div className="mt-3 rounded-2xl bg-white p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 text-[#6C5CE7]" />

                  <p className="text-xs font-semibold">Team activity</p>
                </div>

                <span className="text-[9px] text-[#0F0F14]/30">
                  Live updates
                </span>
              </div>

              <div className="mt-4 space-y-4">
                {[
                  {
                    name: "Sarah",
                    action: "commented on",
                    task: "Homepage design",
                    time: "2m ago",
                  },
                  {
                    name: "Alex",
                    action: "completed",
                    task: "API integration",
                    time: "8m ago",
                  },
                  {
                    name: "Maya",
                    action: "assigned",
                    task: "Final review",
                    time: "14m ago",
                  },
                ].map((item, index) => (
                  <div key={item.name} className="flex gap-3">
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[8px] font-bold text-white ${
                        index === 0
                          ? "bg-pink-400"
                          : index === 1
                            ? "bg-blue-400"
                            : "bg-emerald-400"
                      }`}
                    >
                      {item.name[0]}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] text-[#0F0F14]/60">
                        <span className="font-semibold text-[#0F0F14]">
                          {item.name}
                        </span>{" "}
                        {item.action}{" "}
                        <span className="font-medium text-[#6C5CE7]">
                          {item.task}
                        </span>
                      </p>

                      <p className="mt-1 text-[8px] text-[#0F0F14]/30">
                        {item.time}
                      </p>
                    </div>

                    {index === 1 && (
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Comment box */}
            <div className="mt-3 flex items-center gap-2 rounded-2xl bg-[#0F0F14] p-3">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#6C5CE7] text-[9px] font-bold text-white">
                N
              </div>

              <div className="flex-1 text-[9px] text-white/30">
                Share an update with your team...
              </div>

              <Paperclip className="h-3.5 w-3.5 text-white/30" />

              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#6C5CE7] text-white">
                <Send className="h-3 w-3" />
              </div>
            </div>
          </div>

          {/* Floating notification */}
          <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-black/[0.06] bg-white p-3 shadow-[0_15px_40px_rgba(15,15,20,0.12)] sm:block">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 text-emerald-500">
                <Check className="h-4 w-4" />
              </div>

              <div>
                <p className="text-[9px] text-[#0F0F14]/35">
                  Team progress
                </p>
                <p className="text-[10px] font-semibold">
                  24 tasks completed today
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6C5CE7]/15 bg-[#6C5CE7]/5 px-3 py-1.5 text-xs font-semibold text-[#6C5CE7]">
            <Users className="h-3.5 w-3.5" />
            Collaboration
          </span>

          <h2 className="mt-5 max-w-xl text-3xl font-bold leading-tight tracking-[-0.04em] text-[#0F0F14] sm:text-4xl">
            Bring your team{" "}
            <span className="text-[#6C5CE7]">closer together.</span>
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-7 text-[#0F0F14]/45">
            Keep conversations, updates, files, and project activity together
            so everyone knows what is happening without endless meetings.
          </p>

          <div className="mt-8 space-y-3">
            {[
              "Work together with real-time team updates",
              "Discuss tasks without switching between apps",
              "Keep everyone aligned with shared activity",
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
            href="/features/collaboration"
            className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#6C5CE7]"
          >
            Explore collaboration
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}