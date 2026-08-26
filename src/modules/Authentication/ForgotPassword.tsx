"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Mail, Sparkles } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type ForgotPasswordForm = {
  email: string;
};

export default function ForgotPassword() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordForm>();

  const onSubmit = (data: ForgotPasswordForm) => {
    console.log(data);
  };

  return (
    <main className="min-h-screen bg-[#fafafd] px-5 py-8">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl overflow-hidden rounded-[32px] border border-black/[0.06] bg-white shadow-[0_25px_80px_rgba(15,15,20,0.07)] lg:grid-cols-2">

        {/* Form */}
        <div className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-16">
          <div className="w-full max-w-md">

            {/* Logo */}
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6C5CE7] text-white">
                <Sparkles className="h-4 w-4" />
              </div>

              <span className="text-lg font-bold tracking-tight text-[#0F0F14]">
                Toxci
              </span>
            </Link>

            {/* Icon */}
            <div className="mt-12 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#6C5CE7]/10 text-[#6C5CE7]">
              <Mail className="h-5 w-5" />
            </div>

            {/* Heading */}
            <div className="mt-6">
              <h1 className="text-3xl font-bold tracking-[-0.04em] text-[#0F0F14]">
                Forgot your password?
              </h1>

              <p className="mt-3 max-w-sm text-sm leading-6 text-[#0F0F14]/40">
                No worries. Enter your email address and we'll send you a
                secure link to reset your password.
              </p>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="mt-8 space-y-5"
            >
              <div>
                <Label className="text-xs font-semibold text-[#0F0F14]/70">
                  Email address
                </Label>

                <Input
                  type="email"
                  placeholder="you@example.com"
                  className="mt-2 h-11 rounded-xl border-black/[0.08] text-xs shadow-none focus-visible:border-[#6C5CE7] focus-visible:ring-[#6C5CE7]/15"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: "Enter a valid email address",
                    },
                  })}
                />

                {errors.email && (
                  <p className="mt-1.5 text-[10px] text-red-500">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                className="group h-11 w-full rounded-xl bg-[#6C5CE7] text-xs font-semibold text-white shadow-lg shadow-[#6C5CE7]/20 hover:bg-[#5d4ed5]"
              >
                Send reset link
                <ArrowRight className="ml-2 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Button>
            </form>

            {/* Back */}
            <Link
              href="/login"
              className="mx-auto mt-7 flex w-fit items-center gap-2 text-xs font-medium text-[#0F0F14]/40 transition hover:text-[#6C5CE7]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to sign in
            </Link>

            <p className="mt-10 text-center text-[9px] leading-5 text-[#0F0F14]/25">
              You will receive an email with instructions if an account
              exists for this address.
            </p>
          </div>
        </div>

        {/* Product Showcase */}
        <div className="relative hidden overflow-hidden bg-[#f7f6ff] lg:block">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#6C5CE7]/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#6C5CE7]/10 blur-3xl" />

          <div className="relative flex h-full flex-col justify-center p-10">
            <div className="mx-auto max-w-md">

              <span className="inline-flex items-center gap-2 rounded-full border border-[#6C5CE7]/10 bg-white px-3 py-1.5 text-[9px] font-semibold text-[#6C5CE7] shadow-sm">
                <Sparkles className="h-3 w-3" />
                Your workspace
              </span>

              <h2 className="mt-6 text-3xl font-bold leading-tight tracking-[-0.04em] text-[#0F0F14]">
                Get back to doing
                <br />
                <span className="text-[#6C5CE7]">great work.</span>
              </h2>

              <p className="mt-4 max-w-sm text-xs leading-6 text-[#0F0F14]/40">
                Your projects, tasks, team, and AI-powered productivity tools
                are waiting for you.
              </p>

              {/* Mini Dashboard */}
              <div className="mt-10 rounded-[28px] border border-black/[0.06] bg-white p-3 shadow-[0_25px_70px_rgba(15,15,20,0.10)]">
                <div className="rounded-[20px] bg-[#fafafd] p-5">

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[8px] uppercase tracking-[0.15em] text-black/25">
                        Productivity
                      </p>

                      <p className="mt-1 text-sm font-bold text-[#0F0F14]">
                        This week
                      </p>
                    </div>

                    <div className="rounded-lg bg-[#6C5CE7]/10 px-2 py-1 text-[8px] font-semibold text-[#6C5CE7]">
                      +24.8%
                    </div>
                  </div>

                  {/* Chart */}
                  <div className="mt-7 flex h-28 items-end gap-2">
                    {[35, 52, 45, 68, 60, 78, 72, 92, 84, 100].map(
                      (height, index) => (
                        <div
                          key={index}
                          className="flex-1 rounded-t-md bg-[#6C5CE7]/15"
                          style={{ height: `${height}%` }}
                        />
                      )
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-black/[0.05] pt-4">
                    <span className="text-[9px] text-black/30">
                      Tasks completed
                    </span>

                    <span className="text-xs font-bold text-[#0F0F14]">
                      86 / 100
                    </span>
                  </div>
                </div>
              </div>

              {/* Security note */}
              <div className="mt-5 flex items-center justify-center gap-2 text-[9px] text-[#0F0F14]/30">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Your account is protected with secure authentication.
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}