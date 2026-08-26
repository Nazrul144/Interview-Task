"use client";

import { useState } from "react";
import { Check, Sparkles } from "lucide-react";

type Period = "monthly" | "yearly";
type Currency = "USD" | "EUR" | "GBP";

const CURRENCY_SYMBOLS: Record<Currency, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
};

// rough static conversion for display purposes — swap for live rates later
const CURRENCY_RATE: Record<Currency, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
};

type Plan = {
  name: string;
  priceMonthly: number;
  description: string;
  cta: string;
  popular?: boolean;
  features: { label: string; isNew?: boolean }[];
};

const PLANS: Plan[] = [
  {
    name: "Starter",
    priceMonthly: 89,
    description: "For growing startups just starting to track and grow their tasks.",
    cta: "Start for free",
    features: [
      { label: "Real-time collaboration" },
      { label: "Unlimited projects & tasks" },
      { label: "Advanced task automation" },
      { label: "Team roles & permission control" },
      { label: "AI-powered task assistant" },
    ],
  },
  {
    name: "Growth",
    priceMonthly: 199,
    description: "For freelancers and small businesses ready to scale.",
    cta: "Choose growth",
    popular: true,
    features: [
      { label: "Everything in Starter" },
      { label: "Gantt charts & timeline view", isNew: true },
      { label: "Time tracking & productivity reports", isNew: true },
      { label: "Kanban, calendar & list views", isNew: true },
      { label: "File sharing & cloud storage", isNew: true },
    ],
  },
  {
    name: "Enterprise",
    priceMonthly: 999,
    description: "For large teams and agencies with custom needs.",
    cta: "Contact sale",
    features: [
      { label: "Everything in Growth" },
      { label: "Custom branding & label options", isNew: true },
      { label: "Dedicated account manager", isNew: true },
      { label: "Unlimited team members", isNew: true },
      { label: "SLA-based priority support", isNew: true },
    ],
  },
];

export default function Pricing() {
  const [period, setPeriod] = useState<Period>("monthly");
  const [currency, setCurrency] = useState<Currency>("USD");

  const formatPrice = (monthly: number) => {
    const base = period === "yearly" ? monthly * 0.85 : monthly; // 15% off yearly
    const converted = base * CURRENCY_RATE[currency];
    return Math.round(converted);
  };

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="text-center">
        <p className="text-xs font-medium uppercase tracking-widest text-[#0F0F14]/40">
          Innovation that scales
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F0F14]">
          Transparent plans. Trusted value.
        </h2>
      </div>

      {/* Controls */}
      <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex rounded-full border border-black/10 p-1">
          {(["monthly", "yearly"] as Period[]).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize transition-colors ${
                period === p ? "bg-[#0F0F14] text-white" : "text-[#0F0F14]/60"
              }`}
            >
              {p} {p === "yearly" && <span className="text-xs text-[#6C5CE7]">save 15%</span>}
            </button>
          ))}
        </div>

        <div className="flex gap-1">
          {(["USD", "EUR", "GBP"] as Currency[]).map((c) => (
            <button
              key={c}
              onClick={() => setCurrency(c)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                currency === c
                  ? "bg-[#6C5CE7]/10 text-[#6C5CE7]"
                  : "text-[#0F0F14]/40 hover:text-[#0F0F14]/70"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className={`relative rounded-2xl border p-6 ${
              plan.popular
                ? "border-[#6C5CE7] bg-[#6C5CE7]/[0.03] shadow-lg"
                : "border-black/10"
            }`}
          >
            {plan.popular && (
              <span className="absolute -top-3 left-6 flex items-center gap-1 rounded-full bg-[#6C5CE7] px-3 py-1 text-xs font-medium text-white">
                <Sparkles className="h-3 w-3" />
                Most popular
              </span>
            )}

            <p className="text-sm font-medium text-[#0F0F14]">{plan.name}</p>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="text-3xl font-bold text-[#0F0F14]">
                {CURRENCY_SYMBOLS[currency]}
                {formatPrice(plan.priceMonthly)}
              </span>
              <span className="text-sm text-[#0F0F14]/40">/month</span>
            </div>
            <p className="mt-2 text-xs text-[#0F0F14]/50">{plan.description}</p>

            <button
              className={`mt-6 w-full rounded-full py-2.5 text-sm font-medium transition-colors ${
                plan.popular
                  ? "bg-[#6C5CE7] text-white hover:bg-[#6C5CE7]/90"
                  : "border border-black/10 text-[#0F0F14] hover:bg-black/5"
              }`}
            >
              {plan.cta}
            </button>

            <ul className="mt-6 space-y-3">
              {plan.features.map((f) => (
                <li key={f.label} className="flex items-start gap-2 text-sm">
                  <Check
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      f.isNew ? "text-[#6C5CE7]" : "text-[#0F0F14]/30"
                    }`}
                  />
                  <span className={f.isNew ? "font-medium text-[#0F0F14]" : "text-[#0F0F14]/60"}>
                    {f.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}