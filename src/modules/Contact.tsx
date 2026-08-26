"use client";

import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { FormEvent, useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="overflow-hidden bg-white text-[#0F0F14]">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[650px] overflow-hidden">
        <div className="absolute left-1/2 top-[-300px] h-[650px] w-[900px] -translate-x-1/2 rounded-full bg-[#6C5CE7]/8 blur-3xl" />

        <div className="absolute left-[8%] top-[250px] h-32 w-32 rounded-full bg-purple-300/10 blur-3xl" />

        <div className="absolute right-[8%] top-[180px] h-40 w-40 rounded-full bg-indigo-300/10 blur-3xl" />
      </div>

      {/* Hero */}
      <section className="px-5 pb-16 pt-12 sm:px-8 sm:pt-36">
        <div className="mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#6C5CE7]/15 bg-[#6C5CE7]/5 px-3.5 py-1.5 text-xs font-medium text-[#6C5CE7]">
            <Sparkles className="h-3.5 w-3.5" />
            We&apos;d love to hear from you
          </div>

          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold leading-[1.08] tracking-[-0.04em] sm:text-6xl">
            Let&apos;s start a{" "}
            <span className="text-[#6C5CE7]">conversation.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#0F0F14]/50 sm:text-base">
            Have a question, need help, or want to see how Toxi can transform
            the way your team works? Send us a message and we&apos;ll get back
            to you.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="px-5 pb-24 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Left information */}
          <div className="relative overflow-hidden rounded-[28px] bg-[#0F0F14] p-7 text-white sm:p-9">
            {/* Glow */}
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#6C5CE7]/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl" />

            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/10">
                <MessageCircle className="h-5 w-5 text-white" />
              </div>

              <h2 className="mt-7 text-2xl font-semibold tracking-tight">
                How can we help?
              </h2>

              <p className="mt-3 max-w-sm text-sm leading-6 text-white/50">
                Whether you&apos;re curious about Toxi or already using it,
                our team is here to help you get the most out of your
                workspace.
              </p>

              {/* Contact details */}
              <div className="mt-9 space-y-5">
                <a
                  href="mailto:hello@toxi.com"
                  className="group flex items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.04] p-4 transition hover:bg-white/[0.08]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#6C5CE7]/15 text-[#a59bf4]">
                    <Mail className="h-4 w-4" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-white/40">Email us</p>
                    <p className="mt-1 truncate text-sm font-medium text-white/90">
                      hello@toxi.com
                    </p>
                  </div>

                  <ArrowUpRight className="ml-auto h-4 w-4 text-white/20 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white/60" />
                </a>

                <div className="flex items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.04] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#6C5CE7]/15 text-[#a59bf4]">
                    <Clock3 className="h-4 w-4" />
                  </div>

                  <div>
                    <p className="text-xs text-white/40">Response time</p>
                    <p className="mt-1 text-sm font-medium text-white/90">
                      Usually within 24 hours
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.04] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#6C5CE7]/15 text-[#a59bf4]">
                    <MapPin className="h-4 w-4" />
                  </div>

                  <div>
                    <p className="text-xs text-white/40">Based in</p>
                    <p className="mt-1 text-sm font-medium text-white/90">
                      Built for teams everywhere
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom note */}
              <div className="mt-10 border-t border-white/10 pt-7">
                <p className="text-xs leading-5 text-white/35">
                  We care about your experience. Tell us what you need and
                  we&apos;ll do our best to help.
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-[28px] border border-[#0F0F14]/8 bg-white p-6 shadow-[0_20px_80px_rgba(15,15,20,0.06)] sm:p-9">
            {!submitted ? (
              <>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6C5CE7]">
                    Contact us
                  </p>

                  <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                    Tell us what&apos;s on your mind.
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-[#0F0F14]/45">
                    Fill out the form below and our team will get back to you.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  {/* Name + Email */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-xs font-medium text-[#0F0F14]/70"
                      >
                        Full name
                      </label>

                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="John Smith"
                        required
                        className="h-12 w-full rounded-xl border border-[#0F0F14]/10 bg-[#fafafa] px-4 text-sm outline-none transition placeholder:text-[#0F0F14]/25 focus:border-[#6C5CE7]/50 focus:bg-white focus:ring-4 focus:ring-[#6C5CE7]/10"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-xs font-medium text-[#0F0F14]/70"
                      >
                        Email address
                      </label>

                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="john@company.com"
                        required
                        className="h-12 w-full rounded-xl border border-[#0F0F14]/10 bg-[#fafafa] px-4 text-sm outline-none transition placeholder:text-[#0F0F14]/25 focus:border-[#6C5CE7]/50 focus:bg-white focus:ring-4 focus:ring-[#6C5CE7]/10"
                      />
                    </div>
                  </div>

                  {/* Company */}
                  <div>
                    <label
                      htmlFor="company"
                      className="mb-2 block text-xs font-medium text-[#0F0F14]/70"
                    >
                      Company
                      <span className="ml-1 text-[#0F0F14]/30">
                        (optional)
                      </span>
                    </label>

                    <input
                      id="company"
                      name="company"
                      type="text"
                      placeholder="Your company"
                      className="h-12 w-full rounded-xl border border-[#0F0F14]/10 bg-[#fafafa] px-4 text-sm outline-none transition placeholder:text-[#0F0F14]/25 focus:border-[#6C5CE7]/50 focus:bg-white focus:ring-4 focus:ring-[#6C5CE7]/10"
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-2 block text-xs font-medium text-[#0F0F14]/70"
                    >
                      What can we help with?
                    </label>

                    <div className="relative">
                      <select
                        id="subject"
                        name="subject"
                        required
                        defaultValue=""
                        className="h-12 w-full appearance-none rounded-xl border border-[#0F0F14]/10 bg-[#fafafa] px-4 pr-10 text-sm text-[#0F0F14]/70 outline-none transition focus:border-[#6C5CE7]/50 focus:bg-white focus:ring-4 focus:ring-[#6C5CE7]/10"
                      >
                        <option value="" disabled>
                          Select a topic
                        </option>
                        <option value="general">General question</option>
                        <option value="sales">Talk to sales</option>
                        <option value="support">Product support</option>
                        <option value="partnership">Partnership</option>
                        <option value="feedback">Feedback</option>
                      </select>

                      <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
                        <ArrowRight className="h-4 w-4 rotate-90 text-[#0F0F14]/30" />
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-xs font-medium text-[#0F0F14]/70"
                    >
                      Your message
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      placeholder="Tell us a little about what you need..."
                      className="w-full resize-none rounded-xl border border-[#0F0F14]/10 bg-[#fafafa] px-4 py-3 text-sm leading-6 outline-none transition placeholder:text-[#0F0F14]/25 focus:border-[#6C5CE7]/50 focus:bg-white focus:ring-4 focus:ring-[#6C5CE7]/10"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#6C5CE7] text-sm font-semibold text-white shadow-[0_10px_30px_rgba(108,92,231,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5d4ed0] hover:shadow-[0_15px_35px_rgba(108,92,231,0.3)]"
                  >
                    Send message

                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </button>

                  <p className="text-center text-[11px] leading-5 text-[#0F0F14]/35">
                    By submitting this form, you agree to our terms and
                    privacy policy.
                  </p>
                </form>
              </>
            ) : (
              /* Success state */
              <div className="flex min-h-[600px] flex-col items-center justify-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
                  <CheckCircle2 className="h-8 w-8 text-emerald-500" />
                </div>

                <h2 className="mt-6 text-2xl font-bold tracking-tight">
                  Message sent successfully!
                </h2>

                <p className="mt-3 max-w-sm text-sm leading-6 text-[#0F0F14]/45">
                  Thanks for reaching out. We&apos;ve received your message
                  and someone from our team will get back to you soon.
                </p>

                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#0F0F14]/10 px-5 py-2.5 text-sm font-medium transition hover:border-[#6C5CE7]/30 hover:bg-[#6C5CE7]/5 hover:text-[#6C5CE7]"
                >
                  Send another message
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-5 pb-24 sm:px-8">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-gradient-to-br from-[#6C5CE7] to-[#806dff] px-7 py-10 text-white sm:px-12 sm:py-12">
          <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-purple-300/20 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-7 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-white/70">
                <Sparkles className="h-3.5 w-3.5" />
                Ready when you are
              </div>

              <h2 className="mt-2 max-w-lg text-2xl font-bold tracking-tight sm:text-3xl">
                Make work feel a little easier.
              </h2>

              <p className="mt-2 max-w-md text-sm leading-6 text-white/65">
                Start organizing your team&apos;s work with Toxi today.
              </p>
            </div>

            <a
              href="/"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#6C5CE7] shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              Explore Toxi

              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}