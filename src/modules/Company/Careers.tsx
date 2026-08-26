"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  Heart,
  MapPin,
  Palette,
  Rocket,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";

const jobs = [
  {
    title: "Senior Frontend Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    icon: Code2,
  },
  {
    title: "Product Designer",
    department: "Design",
    location: "Remote",
    type: "Full-time",
    icon: Palette,
  },
  {
    title: "Product Manager",
    department: "Product",
    location: "Remote",
    type: "Full-time",
    icon: Rocket,
  },
  {
    title: "Customer Success Manager",
    department: "Customer Success",
    location: "Remote",
    type: "Full-time",
    icon: Users,
  },
];

const values = [
  {
    icon: Sparkles,
    title: "Do meaningful work",
    description:
      "We care about building things that genuinely make people's work better, not simply shipping more features.",
  },
  {
    icon: Users,
    title: "Build together",
    description:
      "The best ideas rarely come from one person. We listen, collaborate, challenge each other, and move forward together.",
  },
  {
    icon: Zap,
    title: "Move with purpose",
    description:
      "We move quickly, but never just for the sake of speed. Every decision should move the product and our customers forward.",
  },
  {
    icon: Heart,
    title: "Care deeply",
    description:
      "We care about our customers, our teammates, and the quality of everything we put into the world.",
  },
];

export default function Careers() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#0F0F14]">
      {/* ========================================================= */}
      {/* HERO */}
      {/* ========================================================= */}

      <section className="relative px-6 pb-24 pt-24 sm:px-8 sm:pt-32">
        <div className="pointer-events-none absolute left-1/2 top-[-200px] -z-10 h-[550px] w-[850px] -translate-x-1/2 rounded-full bg-[#6C5CE7]/10 blur-3xl" />

        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.9fr]">
            {/* Text */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#6C5CE7]/15 bg-[#6C5CE7]/5 px-3.5 py-1.5 text-xs font-medium text-[#6C5CE7]">
                <BriefcaseBusiness className="h-3.5 w-3.5" />
                Careers at Toxi
              </div>

              <h1 className="mt-6 max-w-2xl text-4xl font-bold leading-[1.05] tracking-[-0.045em] sm:text-6xl">
                Build the future of{" "}
                <span className="text-[#6C5CE7]">work.</span>
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-7 text-[#0F0F14]/50 sm:text-base">
                We&apos;re building a calmer, smarter way for teams to work.
                Come help us create software that people genuinely enjoy
                using every day.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#open-roles"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#6C5CE7] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(108,92,231,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5d4ed0] hover:shadow-[0_15px_35px_rgba(108,92,231,0.3)]"
                >
                  View open roles
                  <ArrowDownIcon />
                </a>

                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full border border-black/10 px-5 py-3 text-sm font-medium text-[#0F0F14]/70 transition-all hover:border-[#6C5CE7]/30 hover:bg-[#6C5CE7]/5 hover:text-[#6C5CE7]"
                >
                  Get in touch
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="relative overflow-hidden rounded-[30px] border border-black/[0.06] bg-[#fafaff] p-5 shadow-[0_30px_100px_rgba(15,15,20,0.1)]">
                <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#6C5CE7]/15 blur-3xl" />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#0F0F14]/30">
                        Your next chapter
                      </p>

                      <h3 className="mt-1 text-xl font-semibold">
                        Starts here.
                      </h3>
                    </div>

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#6C5CE7] text-white shadow-lg shadow-[#6C5CE7]/20">
                      <Rocket className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="mt-7 space-y-3">
                    <CareerMiniCard
                      icon={Code2}
                      title="Build"
                      text="Create products people love."
                    />

                    <CareerMiniCard
                      icon={Users}
                      title="Collaborate"
                      text="Work with thoughtful people."
                    />

                    <CareerMiniCard
                      icon={Sparkles}
                      title="Grow"
                      text="Learn something new every day."
                    />
                  </div>

                  <div className="mt-5 rounded-2xl bg-[#0F0F14] p-4 text-white">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                        <Heart className="h-4 w-4 text-[#a79df6]" />
                      </div>

                      <div>
                        <p className="text-xs font-semibold">
                          Work with purpose
                        </p>
                        <p className="mt-0.5 text-[10px] text-white/40">
                          Make an impact that matters.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-7 hidden rounded-2xl border border-black/[0.06] bg-white p-4 shadow-[0_20px_50px_rgba(15,15,20,0.12)] sm:block">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>

                  <div>
                    <p className="text-[10px] text-[#0F0F14]/35">
                      Team status
                    </p>
                    <p className="text-xs font-semibold">
                      Building together
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* INTRO */}
      {/* ========================================================= */}

      <section className="border-y border-black/[0.05] bg-[#fafafa] px-6 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6C5CE7]">
            Why Toxi
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-[-0.035em] sm:text-4xl">
            Come for the challenge.
            <br />
            Stay for the people.
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#0F0F14]/45 sm:text-base">
            We&apos;re a small, ambitious team working on a problem that
            affects almost everyone: how to make modern work feel less
            complicated. There&apos;s a lot to build, and we want thoughtful
            people alongside us for the journey.
          </p>
        </div>
      </section>

      {/* ========================================================= */}
      {/* VALUES */}
      {/* ========================================================= */}

      <section className="px-6 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6C5CE7]">
              How we work
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-[-0.035em] sm:text-4xl">
              A team built around good work.
            </h2>

            <p className="mt-4 text-sm leading-6 text-[#0F0F14]/45">
              We believe the way we work matters just as much as what we
              build.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="group rounded-[24px] border border-black/[0.06] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#6C5CE7]/20 hover:shadow-[0_20px_50px_rgba(15,15,20,0.06)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f3f1ff] text-[#6C5CE7] transition-all duration-300 group-hover:bg-[#6C5CE7] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 text-base font-semibold">
                    {value.title}
                  </h3>

                  <p className="mt-2 max-w-md text-sm leading-6 text-[#0F0F14]/45">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* PERKS */}
      {/* ========================================================= */}

      <section className="px-6 pb-24 sm:px-8 sm:pb-32">
        <div className="mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-[32px] bg-[#0F0F14] px-7 py-12 text-white sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#6C5CE7]/30 blur-3xl" />

            <div className="relative grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9c91f5]">
                  Life at Toxi
                </p>

                <h2 className="mt-4 text-3xl font-bold tracking-[-0.035em] sm:text-4xl">
                  Do your best work,
                  <br />
                  your way.
                </h2>

                <p className="mt-5 max-w-md text-sm leading-6 text-white/40">
                  We want people to have the freedom and support they need
                  to do meaningful work without unnecessary friction.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  "Remote-friendly",
                  "Flexible working hours",
                  "Learning & development",
                  "Meaningful ownership",
                  "Generous time off",
                  "Collaborative culture",
                ].map((perk) => (
                  <div
                    key={perk}
                    className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.04] px-4 py-3.5"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#9c91f5]" />

                    <span className="text-xs text-white/65">
                      {perk}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* OPEN ROLES */}
      {/* ========================================================= */}

      <section
        id="open-roles"
        className="bg-[#f8f8fb] px-6 py-24 sm:px-8 sm:py-32"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6C5CE7]">
                Open positions
              </p>

              <h2 className="mt-4 text-3xl font-bold tracking-[-0.035em] sm:text-4xl">
                Find your next role.
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-6 text-[#0F0F14]/45">
                If you&apos;re excited about the future of work, we&apos;d
                love to hear from you.
              </p>
            </div>

            <span className="text-xs font-medium text-[#0F0F14]/35">
              {jobs.length} open positions
            </span>
          </div>

          <div className="mt-10 space-y-3">
            {jobs.map((job) => {
              const Icon = job.icon;

              return (
                <Link
                  key={job.title}
                  href={`/careers/${job.title
                    .toLowerCase()
                    .replaceAll(" ", "-")}`}
                  className="group flex flex-col gap-5 rounded-[22px] border border-black/[0.06] bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#6C5CE7]/20 hover:shadow-[0_15px_40px_rgba(15,15,20,0.06)] sm:flex-row sm:items-center sm:p-6"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f3f1ff] text-[#6C5CE7] transition-colors group-hover:bg-[#6C5CE7] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold">
                      {job.title}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#0F0F14]/40">
                      <span>{job.department}</span>

                      <span className="h-1 w-1 rounded-full bg-black/15" />

                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {job.location}
                      </span>

                      <span className="h-1 w-1 rounded-full bg-black/15" />

                      <span>{job.type}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-semibold text-[#6C5CE7]">
                    View role

                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Don't see a role */}
          <div className="mt-8 rounded-[24px] border border-dashed border-[#6C5CE7]/20 bg-[#6C5CE7]/[0.03] p-6 text-center sm:p-8">
            <p className="text-sm font-semibold">
              Don&apos;t see the right role?
            </p>

            <p className="mx-auto mt-2 max-w-lg text-xs leading-5 text-[#0F0F14]/40">
              We&apos;re always interested in meeting talented people.
              Send us a note and tell us what you could bring to Toxi.
            </p>

            <Link
              href="/contact"
              className="group mt-5 inline-flex items-center gap-2 rounded-full bg-[#0F0F14] px-5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#6C5CE7]"
            >
              Introduce yourself
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* FINAL CTA */}
      {/* ========================================================= */}

      <section className="px-6 py-24 sm:px-8 sm:py-28">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[30px] bg-gradient-to-br from-[#6C5CE7] to-[#806ff2] px-7 py-12 text-white sm:px-12 sm:py-14">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/15 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/55">
                Your next chapter
              </p>

              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Ready to build something meaningful?
              </h2>

              <p className="mt-2 max-w-lg text-sm leading-6 text-white/60">
                Join us and help shape the future of how teams work.
              </p>
            </div>

            <a
              href="#open-roles"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#6C5CE7] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            >
              Explore open roles

              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ============================================================= */
/* SMALL COMPONENTS */
/* ============================================================= */

function CareerMiniCard({
  icon: Icon,
  title,
  text,
}: {
  icon: React.ElementType;
  title: string;
  text: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f3f1ff] text-[#6C5CE7]">
        <Icon className="h-4 w-4" />
      </div>

      <div>
        <p className="text-xs font-semibold">{title}</p>
        <p className="mt-0.5 text-[10px] text-[#0F0F14]/35">
          {text}
        </p>
      </div>
    </div>
  );
}

function ArrowDownIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
    >
      <path
        d="M8 3v9M4.5 8.5 8 12l3.5-3.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}