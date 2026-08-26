"use client";

import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock3,
  ExternalLink,
  Server,
  ShieldCheck,
  Wifi,
} from "lucide-react";

const services = [
  { name: "Web Application", uptime: "99.99%", status: "Operational" },
  { name: "API", uptime: "99.98%", status: "Operational" },
  { name: "Database", uptime: "99.99%", status: "Operational" },
  { name: "Authentication", uptime: "100%", status: "Operational" },
];

const incidents = [
  {
    date: "Aug 18, 2026",
    title: "API latency increased",
    duration: "Resolved in 18 min",
  },
  {
    date: "Aug 07, 2026",
    title: "Scheduled database maintenance",
    duration: "Completed successfully",
  },
];

export default function SystemStatus() {
  return (
    <section className="relative overflow-hidden bg-white px-6 py-24 sm:px-8 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-emerald-500/5 blur-3xl" />

      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/15 bg-emerald-500/5 px-3 py-1.5 text-xs font-semibold text-emerald-600">
              <Activity className="h-3.5 w-3.5" />
              System status
            </span>

            <h2 className="mt-5 max-w-2xl text-3xl font-bold leading-tight tracking-[-0.04em] text-[#0F0F14] sm:text-4xl">
              Everything is{" "}
              <span className="text-emerald-500">running smoothly.</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#0F0F14]/45">
              Real-time information about our services, uptime, and recent
              incidents.
            </p>
          </div>

          <Link
            href="/status"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#0F0F14]"
          >
            Open status page
            <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Overall Status */}
        <div className="mt-12 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="relative overflow-hidden rounded-[28px] bg-[#0F0F14] p-6 text-white sm:p-7">
            <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-emerald-500/15 blur-3xl" />

            <div className="relative flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-400">
                <ShieldCheck className="h-6 w-6" />
              </div>

              <div>
                <p className="text-[9px] uppercase tracking-[0.15em] text-white/30">
                  Current status
                </p>

                <h3 className="mt-1 text-xl font-bold">
                  All systems operational
                </h3>
              </div>
            </div>

            <div className="relative mt-8 flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />

              <span className="text-[10px] text-white/40">
                Last checked just now
              </span>
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-[24px] border border-black/[0.06] bg-[#f8f8fb] p-5">
              <p className="text-[9px] uppercase tracking-[0.12em] text-[#0F0F14]/30">
                Uptime
              </p>

              <p className="mt-2 text-2xl font-bold tracking-tight text-[#0F0F14]">
                99.99%
              </p>

              <p className="mt-1 text-[9px] text-emerald-500">
                Last 30 days
              </p>
            </div>

            <div className="rounded-[24px] border border-black/[0.06] bg-[#f8f8fb] p-5">
              <p className="text-[9px] uppercase tracking-[0.12em] text-[#0F0F14]/30">
                Response time
              </p>

              <p className="mt-2 text-2xl font-bold tracking-tight text-[#0F0F14]">
                142ms
              </p>

              <p className="mt-1 text-[9px] text-emerald-500">
                Average latency
              </p>
            </div>
          </div>
        </div>

        {/* Services */}
        <div className="mt-5 rounded-[26px] border border-black/[0.06] bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[9px] uppercase tracking-[0.15em] text-[#0F0F14]/30">
                Services
              </p>

              <h3 className="mt-1 text-sm font-bold text-[#0F0F14]">
                Service health
              </h3>
            </div>

            <Server className="h-4 w-4 text-[#0F0F14]/15" />
          </div>

          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            {services.map((service) => (
              <div
                key={service.name}
                className="group rounded-2xl border border-black/[0.05] bg-[#fafafd] p-4 transition hover:border-emerald-500/15"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500">
                    <Check className="h-4 w-4" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-semibold text-[#0F0F14]">
                      {service.name}
                    </p>

                    <div className="mt-1 flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

                      <span className="text-[9px] text-emerald-600">
                        {service.status}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-[11px] font-bold text-[#0F0F14]">
                      {service.uptime}
                    </p>

                    <p className="mt-1 text-[8px] text-[#0F0F14]/25">
                      uptime
                    </p>
                  </div>
                </div>

                {/* Uptime bars */}
                <div className="mt-4 flex gap-0.5">
                  {Array.from({ length: 24 }).map((_, i) => (
                    <span
                      key={i}
                      className="h-4 flex-1 rounded-[2px] bg-emerald-400/70"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Incidents + Subscribe */}
        <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_0.65fr]">
          <div className="rounded-[24px] border border-black/[0.06] bg-[#f8f8fb] p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[9px] uppercase tracking-[0.15em] text-[#0F0F14]/30">
                  Incident history
                </p>

                <h3 className="mt-1 text-sm font-bold text-[#0F0F14]">
                  Recent events
                </h3>
              </div>

              <Clock3 className="h-4 w-4 text-[#0F0F14]/15" />
            </div>

            <div className="mt-4 space-y-2">
              {incidents.map((incident) => (
                <div
                  key={incident.title}
                  className="flex items-center gap-3 rounded-xl border border-black/[0.05] bg-white px-4 py-3"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-500">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold text-[#0F0F14]">
                      {incident.title}
                    </p>

                    <p className="mt-1 text-[8px] text-[#0F0F14]/30">
                      {incident.date} · {incident.duration}
                    </p>
                  </div>

                  <span className="text-[8px] font-medium text-emerald-500">
                    Resolved
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Subscribe */}
          <div className="relative overflow-hidden rounded-[24px] bg-[#f1efff] p-6">
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#6C5CE7]/10 blur-2xl" />

            <div className="relative">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6C5CE7] text-white">
                <Wifi className="h-4 w-4" />
              </div>

              <h3 className="mt-5 text-lg font-bold tracking-[-0.03em] text-[#0F0F14]">
                Stay informed
              </h3>

              <p className="mt-2 text-[10px] leading-5 text-[#0F0F14]/40">
                Get notified about incidents, maintenance, and service
                updates.
              </p>

              <Link
                href="/status/subscribe"
                className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[#0F0F14] px-4 py-2.5 text-[10px] font-semibold text-white transition hover:bg-[#6C5CE7]"
              >
                Subscribe to updates
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-7 flex items-center justify-center gap-2 text-[9px] text-[#0F0F14]/30">
          <Activity className="h-3 w-3 text-emerald-500" />
          Monitoring all systems 24/7
        </div>
      </div>
    </section>
  );
}