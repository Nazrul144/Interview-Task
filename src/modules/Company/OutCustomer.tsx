"use client";

import Link from "next/link";
import { ArrowUpRight, Quote, Star } from "lucide-react";

const customers = [
  { name: "Vanta" },
  { name: "Coinbase" },
  { name: "Secureframe" },
  { name: "Milliman" },
  { name: "Awardco" },
];

const testimonials = [
  {
    quote:
      "Toxi gives our team one clear place to understand what needs to happen next.",
    name: "Sarah Mitchell",
    role: "Head of Operations",
    company: "Vanta",
  },
  {
    quote:
      "We spend less time managing work and more time actually getting things done.",
    name: "Daniel Cooper",
    role: "Product Lead",
    company: "Coinbase",
  },
  {
    quote:
      "The simplicity is what makes Toxi different. Our whole team understood it immediately.",
    name: "Emma Wilson",
    role: "Operations Manager",
    company: "Secureframe",
  },
];

export default function OurCustomer() {
  return (
    <section className="bg-white px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6C5CE7]">
            Our customers
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-[-0.04em] text-[#0F0F14] sm:text-4xl">
            Loved by teams that{" "}
            <span className="text-[#6C5CE7]">move fast.</span>
          </h2>

          <p className="mt-4 text-sm leading-6 text-[#0F0F14]/45">
            From growing startups to established teams, Toxi helps people
            stay focused, aligned, and productive.
          </p>
        </div>

        {/* Logos */}
        <div className="mt-12 grid grid-cols-2 divide-x divide-y divide-black/[0.06] overflow-hidden rounded-2xl border border-black/[0.06] sm:grid-cols-5 sm:divide-y-0">
          {customers.map((customer) => (
            <div
              key={customer.name}
              className="flex h-20 items-center justify-center text-sm font-semibold tracking-tight text-[#0F0F14]/35 transition-colors hover:text-[#6C5CE7]"
            >
              {customer.name}
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="group rounded-[24px] border border-black/[0.06] bg-[#fafafa] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#6C5CE7]/20 hover:bg-white hover:shadow-[0_20px_50px_rgba(15,15,20,0.06)]"
            >
              <div className="flex items-center gap-1 text-[#6C5CE7]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="h-3.5 w-3.5 fill-current"
                  />
                ))}
              </div>

              <Quote className="mt-6 h-6 w-6 text-[#6C5CE7]/20" />

              <p className="mt-3 text-sm leading-6 text-[#0F0F14]/65">
                “{item.quote}”
              </p>

              <div className="mt-6 border-t border-black/[0.06] pt-4">
                <p className="text-xs font-semibold text-[#0F0F14]">
                  {item.name}
                </p>

                <p className="mt-1 text-[11px] text-[#0F0F14]/40">
                  {item.role} · {item.company}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-[24px] bg-[#0F0F14] px-7 py-7 text-white sm:flex-row">
          <div>
            <h3 className="text-base font-semibold">
              Ready to make work simpler?
            </h3>

            <p className="mt-1 text-xs text-white/40">
              See how Toxi can help your team move faster.
            </p>
          </div>

          <Link
            href="/demo"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#6C5CE7] px-5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#7b6cf0]"
          >
            Get a demo
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}