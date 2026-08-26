"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Testimonial = {
  name: string;
  role: string;
  company: string;
  quote: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Richard Owusu",
    role: "Community Organiser",
    company: "Nestlé",
    quote:
      "We cut our support ticket backlog in half within six weeks — mostly by automating the triage step we used to do manually every morning.",
  },
  {
    name: "Rudra Ghosh",
    role: "Ops Lead",
    company: "Nestlé",
    quote:
      "The workload view finally gave us a real reason to stop scheduling a daily standup. People just check the board now.",
  },
  {
    name: "Amara Chen",
    role: "Product Manager",
    company: "Nestlé",
    quote:
      "Onboarding a new hire used to take a week of shadowing. With shared workspaces and clear task ownership, it takes two days.",
  },
];

export default function Testimonial() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scrollToIndex = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[index] as HTMLElement;
    card?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onScroll = () => {
      const cardWidth = track.children[0]?.clientWidth ?? 1;
      const index = Math.round(track.scrollLeft / (cardWidth + 16));
      setActive(index);
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-[#0F0F14]/40">
            Testimonials
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F0F14]">
            Experiences shared by our customers
          </h2>
        </div>

        <div className="hidden gap-2 sm:flex">
          <button
            onClick={() => scrollToIndex(Math.max(active - 1, 0))}
            className="rounded-full border border-black/10 p-2 hover:bg-black/5"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => scrollToIndex(Math.min(active + 1, TESTIMONIALS.length - 1))}
            className="rounded-full border border-black/10 p-2 hover:bg-black/5"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {TESTIMONIALS.map((t, i) => (
          <div
            key={t.name}
            className="w-[85%] shrink-0 snap-start rounded-2xl border border-black/5 bg-[#F9F9FB] p-6 sm:w-[45%] lg:w-[31%]"
          >
            <span className="text-xs font-semibold text-[#0F0F14]/40">
              {t.company}
            </span>
            <p className="mt-4 text-sm leading-relaxed text-[#0F0F14]/80">
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="mt-6 flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-[#6C5CE7] to-black/10" />
              <div>
                <p className="text-sm font-medium text-[#0F0F14]">{t.name}</p>
                <p className="text-xs text-[#0F0F14]/50">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="mt-4 flex justify-center gap-1.5">
        {TESTIMONIALS.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollToIndex(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === active ? "w-6 bg-[#6C5CE7]" : "w-1.5 bg-black/10"
            }`}
            aria-label={`Go to testimonial ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}