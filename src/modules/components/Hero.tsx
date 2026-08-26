"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
import { Wind, FileEdit } from "lucide-react";

const CHART_DATA = [
  { month: "Jan", value: 22 },
  { month: "Feb", value: 30 },
  { month: "Mar", value: 48 },
  { month: "Apr", value: 34 },
  { month: "May", value: 26 },
  { month: "Jun", value: 20 },
];

// --- count-up hook: animates once when the element enters the viewport ---
function useCountUp(end: number, durationMs = 1200) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - startTime) / durationMs, 1);
            setValue(Math.round(end * progress));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [end, durationMs]);

  return { value, ref };
}

export default function Hero() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const progress = useCountUp(38);

  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { innerWidth, innerHeight } = window;
    const x = (e.clientX / innerWidth - 0.5) * 8;
    const y = (e.clientY / innerHeight - 0.5) * 8;
    setTilt({ x, y });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Subscribe submitted:", email);
    setSubmitted(true);
    setEmail("");
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-gradient-to-b from-[#EAF7EC] to-[#F4F1FF] px-6 pb-24 pt-16 text-center"
    >
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6C5CE7]/10 px-3 py-1 text-xs font-medium text-[#6C5CE7]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#6C5CE7]" />
        New — Smart task management
      </span>

      <h1 className="mx-auto mt-5 max-w-2xl text-4xl font-bold tracking-tight text-[#0F0F14] sm:text-5xl">
        Where teams move faster &amp; work gets done
      </h1>

      <p className="mx-auto mt-4 max-w-md text-sm text-[#0F0F14]/60">
        Map out tasks, work together effortlessly, and follow progress
        all from one beautifully unified tool.
      </p>

      <form
        onSubmit={handleSubscribe}
        className="mx-auto mt-6 flex max-w-md items-center gap-2 rounded-full border border-black/10 bg-white p-1.5 shadow-sm"
      >
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Business email address"
          className="w-full bg-transparent px-3 text-sm text-[#0F0F14] outline-none placeholder:text-[#0F0F14]/40"
        />
        <button
          type="submit"
          className="shrink-0 rounded-full bg-[#6C5CE7] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#6C5CE7]/90"
        >
          {submitted ? "Subscribed ✓" : "Subscribe now"}
        </button>
      </form>

      {/* Floating stat cards */}
      <div className="relative mx-auto mt-16 grid max-w-4xl gap-5 sm:grid-cols-3">
        {/* Card 1: Design branding progress */}
        <div
          style={{ transform: `translate(${-tilt.x}px, ${-tilt.y}px)` }}
          className="rounded-2xl border border-black/5 bg-white p-4 text-left shadow-lg transition-transform duration-200"
        >
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#6C5CE7]/10">
              <FileEdit className="h-4 w-4 text-[#6C5CE7]" />
            </span>
            <div>
              <p className="text-sm font-medium text-[#0F0F14]">
                Design branding
              </p>
              <p className="text-xs text-[#0F0F14]/50">Team · Jack Wins</p>
            </div>
          </div>
          <div ref={progress.ref} className="mt-4">
            <div className="mb-1 flex justify-between text-xs">
              <span className="text-[#0F0F14]/50">Progress</span>
              <span className="font-medium text-[#0F0F14]">
                {progress.value}%
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-black/5">
              <div
                className="h-1.5 rounded-full bg-[#6C5CE7] transition-all duration-300"
                style={{ width: `${progress.value}%` }}
              />
            </div>
          </div>
        </div>

        {/* Card 2: Task completed chart */}
        <div className="rounded-2xl border border-black/5 bg-white p-4 text-left shadow-lg">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-medium text-[#0F0F14]">
              Task completed
            </p>
            <span className="text-xs text-[#0F0F14]/40">Yearly ▾</span>
          </div>
          <ResponsiveContainer width="100%" height={110}>
            <BarChart data={CHART_DATA} barCategoryGap="30%">
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: "#0F0F1480" }}
              />
              <Tooltip
                cursor={{ fill: "rgba(108,92,231,0.06)" }}
                contentStyle={{ fontSize: 12, borderRadius: 8 }}
              />
              <Bar dataKey="value" radius={[4, 4, 4, 4]}>
                {CHART_DATA.map((entry) => (
                  <rect key={entry.month} fill="#6C5CE7" opacity={entry.month === "Mar" ? 1 : 0.15} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Card 3: time spent + meeting */}
        <div
          style={{ transform: `translate(${tilt.x}px, ${tilt.y}px)` }}
          className="flex flex-col gap-3 transition-transform duration-200"
        >
          <div className="flex items-center gap-2 rounded-2xl border border-black/5 bg-white p-4 text-left shadow-lg">
            <Wind className="h-5 w-5 text-[#6C5CE7]" />
            <div>
              <p className="text-sm font-semibold text-[#0F0F14]">7h 24m</p>
              <p className="text-xs text-[#0F0F14]/50">Average time spent</p>
            </div>
          </div>
          <div className="rounded-2xl bg-[#0F0F14] p-4 text-left text-white shadow-lg">
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
              </span>
              <p className="text-xs font-medium">Technical meeting</p>
            </div>
            <p className="mt-1 text-xs text-white/50">
              This is the result of exploration today. I&apos;ve made
              desktop applications task
            </p>
            <p className="mt-2 text-[11px] text-white/40">
              August 26, 2026 · 06:00 PM
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
