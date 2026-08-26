"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { ArrowRight, Eye, EyeOff, Sparkles } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

type LoginForm = {
  email: string;
  password: string;
  remember: boolean;
};

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>();

  const onSubmit = (data: LoginForm) => {
    console.log(data);
  };

  return (
    <main className="min-h-screen bg-[#fafafd] px-5 py-8">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl overflow-hidden rounded-[32px] border border-black/[0.06] bg-white shadow-[0_25px_80px_rgba(15,15,20,0.07)] lg:grid-cols-2">


      {/* Right - Product Preview */}
        <div className="relative hidden overflow-hidden bg-[#0F0F14] lg:block">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#6C5CE7]/25 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-[#6C5CE7]/15 blur-3xl" />

          <div className="relative flex h-full flex-col justify-between p-10">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[9px] font-medium text-white/50">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Your workspace is waiting
              </span>

              <h2 className="mt-8 max-w-md text-3xl font-bold leading-tight tracking-[-0.04em] text-white">
                Turn your ideas into{" "}
                <span className="text-[#9b91f5]">real progress.</span>
              </h2>

              <p className="mt-4 max-w-sm text-xs leading-6 text-white/35">
                Manage projects, collaborate with your team, and let AI help
                you focus on what matters most.
              </p>
            </div>

            {/* Dashboard Preview */}
            <div className="relative mx-auto mt-10 w-full max-w-md">
              <div className="rounded-[24px] border border-white/10 bg-white/[0.06] p-3 shadow-2xl backdrop-blur-xl">
                <div className="rounded-2xl bg-white p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[8px] uppercase tracking-[0.15em] text-black/25">
                        My workspace
                      </p>

                      <p className="mt-1 text-xs font-bold text-[#0F0F14]">
                        Product launch
                      </p>
                    </div>

                    <div className="h-7 w-7 rounded-full bg-[#6C5CE7]/10" />
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-2">
                    {[
                      ["18", "Tasks"],
                      ["86%", "Progress"],
                      ["6", "Members"],
                    ].map(([value, label]) => (
                      <div
                        key={label}
                        className="rounded-xl bg-[#f8f8fb] p-3"
                      >
                        <p className="text-sm font-bold text-[#0F0F14]">
                          {value}
                        </p>

                        <p className="mt-1 text-[8px] text-black/30">
                          {label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 rounded-xl bg-[#0F0F14] p-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#6C5CE7]">
                        <Sparkles className="h-3 w-3 text-white" />
                      </div>

                      <div>
                        <p className="text-[8px] text-white/30">
                          AI suggestion
                        </p>
                        <p className="text-[9px] font-medium text-white">
                          Focus on your highest priority task.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-5 -right-5 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-xl">
                <p className="text-[8px] text-white/30">Productivity</p>
                <p className="mt-1 text-sm font-bold text-white">+24.8%</p>
              </div>
            </div>

            <p className="mt-12 text-[9px] text-white/20">
              Everything your team needs. All in one place.
            </p>
          </div>
        </div>

        {/* Left - Login */}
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

            <div className="mt-10">
              <h1 className="text-3xl font-bold tracking-[-0.04em] text-[#0F0F14]">
                Welcome back
              </h1>

              <p className="mt-2 text-sm text-[#0F0F14]/40">
                Sign in to continue to your workspace.
              </p>
            </div>

            {/* Google */}
            <Button
              type="button"
              variant="outline"
              className="mt-8 h-11 w-full rounded-xl border-black/[0.08] text-xs font-medium hover:bg-black/[0.02]"
            >
              <span className="mr-2 text-sm font-bold">G</span>
              Continue with Google
            </Button>

            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-black/[0.06]" />
              <span className="text-[9px] text-[#0F0F14]/25">
                OR CONTINUE WITH EMAIL
              </span>
              <div className="h-px flex-1 bg-black/[0.06]" />
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Email */}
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

              {/* Password */}
              <div>
                <div className="flex items-center justify-between">
                  <Label className="text-xs font-semibold text-[#0F0F14]/70">
                    Password
                  </Label>

                  <Link
                    href="/forgot-password"
                    className="text-[10px] font-medium text-[#6C5CE7] hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="relative mt-2">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="h-11 rounded-xl border-black/[0.08] pr-11 text-xs shadow-none focus-visible:border-[#6C5CE7] focus-visible:ring-[#6C5CE7]/15"
                    {...register("password", {
                      required: "Password is required",
                      minLength: {
                        value: 6,
                        message: "Password must be at least 6 characters",
                      },
                    })}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#0F0F14]/25 hover:text-[#0F0F14]/50"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {errors.password && (
                  <p className="mt-1.5 text-[10px] text-red-500">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Remember */}
              <div className="flex items-center gap-2">
                <Checkbox
                  id="remember"
                  {...register("remember")}
                  className="h-4 w-4 rounded border-black/15 data-[state=checked]:border-[#6C5CE7] data-[state=checked]:bg-[#6C5CE7]"
                />

                <Label
                  htmlFor="remember"
                  className="text-[10px] font-normal text-[#0F0F14]/45"
                >
                  Remember me for 30 days
                </Label>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                className="group h-11 w-full rounded-xl bg-[#6C5CE7] cursor-pointer text-xs font-semibold text-white shadow-lg shadow-[#6C5CE7]/20 hover:bg-[#5d4ed5]"
              >
                Sign in
                <ArrowRight className="ml-2 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Button>
            </form>

            <p className="mt-7 text-center text-xs text-[#0F0F14]/40">
              Don't have an account?{" "}
              <Link
                href="/register"
                className="font-semibold text-[#6C5CE7] hover:underline"
              >
                Create an account
              </Link>
            </p>

            <p className="mt-8 text-center text-[9px] leading-5 text-[#0F0F14]/25">
              By continuing, you agree to our{" "}
              <Link href="/terms" className="underline">
                Terms
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="underline">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>

        
      </div>
    </main>
  );
}