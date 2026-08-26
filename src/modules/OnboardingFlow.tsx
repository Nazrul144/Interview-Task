"use client";

import { useEffect, useState } from "react";
import { UserPlus, Users, Zap, TrendingUp, type LucideIcon } from "lucide-react";

type Step = {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
};

const STEPS: Step[] = [
  {
    id: 1,
    title: "Create your account",
    description: "Sign up in seconds — no credit card, no setup calls.",
    icon: UserPlus,
  },
  {
    id: 2,
    title: "Invite your team",
    description: "Bring teammates in with role-based permissions from day one.",
    icon: Users,
  },
  {
    id: 3,
    title: "Automate the busywork",
    description: "AI sorts, assigns, and prioritizes tasks as they come in.",
    icon: Zap,
  },
  {
    id: 4,
    title: "Track real progress",
    description: "See velocity, blockers, and workload at a glance — no status meetings.",
    icon: TrendingUp,
  },
];

const STEP_DURATION = 4000;

export default function OnboardingFlow() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % STEPS.length);
    }, STEP_DURATION);
    return () => clearInterval(timer);
  }, [paused, active]);

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-[#0F0F14]">
          Start improving productivity with just 4 steps
        </h2>
        <p className="mt-3 text-sm text-[#0F0F14]/60">
          Transform your team&apos;s potential into performance — see it happen in real time.
        </p>
      </div>

      <div
        className="mt-14 grid gap-10 lg:grid-cols-2 lg:items-center"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Step list */}
        <div className="space-y-2">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            const isActive = i === active;
            return (
              <button
                key={step.id}
                onClick={() => setActive(i)}
                className={`relative flex w-full items-start gap-4 overflow-hidden rounded-xl border p-4 text-left transition-colors ${
                  isActive
                    ? "border-[#6C5CE7]/30 bg-[#6C5CE7]/5"
                    : "border-transparent hover:bg-black/[0.02]"
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                    isActive ? "bg-[#6C5CE7] text-white" : "bg-black/5 text-[#0F0F14]/50"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#0F0F14]">{step.title}</p>
                  <p className="mt-1 text-xs text-[#0F0F14]/50">{step.description}</p>
                </div>

                {/* progress bar, only animates on the active step */}
                {isActive && (
                  <span className="absolute bottom-0 left-0 h-0.5 w-full bg-black/5">
                    <span
                      key={active}
                      className="block h-full bg-[#6C5CE7]"
                      style={{ animation: `fillBar ${STEP_DURATION}ms linear forwards` }}
                    />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Live preview panel */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-black/5 bg-[#0F0F14] p-6">
          {STEPS.map((step, i) => (
            <div
              key={step.id}
              className={`absolute inset-6 flex flex-col justify-center transition-opacity duration-500 ${
                i === active ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <PreviewMock stepIndex={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Abstract mock UI per step — swap these for real product screenshots later
function PreviewMock({ stepIndex }: { stepIndex: number }) {
  const mocks = [
    // 1: account creation
    <div key="1" className="space-y-3">
      <div className="h-3 w-1/3 rounded bg-white/20" />
      <div className="h-10 rounded-lg border border-white/10 bg-white/5" />
      <div className="h-10 w-2/3 rounded-lg bg-[#6C5CE7]" />
    </div>,
    // 2: invite team
    <div key="2" className="flex -space-x-3">
      {[1, 2, 3, 4].map((n) => (
        <div
          key={n}
          className="h-10 w-10 rounded-full border-2 border-[#0F0F14] bg-gradient-to-br from-[#6C5CE7] to-white/30"
        />
      ))}
      <div className="ml-4 flex h-10 w-10 items-center justify-center rounded-full border-2 border-dashed border-white/30 text-xs text-white/50">
        +
      </div>
    </div>,
    // 3: automation
    <div key="3" className="space-y-2">
      {[80, 55, 70].map((w, idx) => (
        <div key={idx} className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#6C5CE7]" />
          <div className="h-2 rounded bg-white/10" style={{ width: `${w}%` }} />
        </div>
      ))}
    </div>,
    // 4: progress tracking
    <div key="4" className="flex items-end gap-2">
      {[40, 70, 55, 90, 65].map((h, idx) => (
        <div
          key={idx}
          className="w-6 rounded-t bg-[#6C5CE7]"
          style={{ height: `${h}px`, opacity: 0.3 + idx * 0.15 }}
        />
      ))}
    </div>,
  ];
  return mocks[stepIndex];
}