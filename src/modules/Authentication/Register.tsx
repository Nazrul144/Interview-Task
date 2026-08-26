"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Sparkles,
} from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { registerUser } from "@/lib/auth";

type RegisterForm = {
  name: string;
  email: string;
  password: string;
  terms: boolean;
};

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const router = useRouter();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RegisterForm>({
    defaultValues: {
      terms: false,
    },
  });

  const onSubmit = async (data: RegisterForm) => {
    setApiError(null);
    setSuccessMessage(null);
    setIsSubmitting(true);

    try {
      await registerUser({
        full_name: data.name,
        email: data.email,
        password: data.password,
        role: "programmer",
      });

      setSuccessMessage(
        "Account created successfully! Redirecting to login..."
      );

      setTimeout(() => {
        router.push("/login");
      }, 1500);
    } catch (err) {
      setApiError(
        err instanceof Error
          ? err.message
          : "Registration failed. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#fafafd] px-5 py-8">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl overflow-hidden rounded-[32px] border border-black/[0.06] bg-white shadow-[0_25px_80px_rgba(15,15,20,0.07)] lg:grid-cols-2">

        {/* Register Form */}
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

            {/* Heading */}
            <div className="mt-9">
              <h1 className="text-3xl font-bold tracking-[-0.04em] text-[#0F0F14]">
                Create your account
              </h1>

              <p className="mt-2 text-sm text-[#0F0F14]/40">
                Start organizing your work and get more done.
              </p>
            </div>

            {/* Google */}
            <Button
              type="button"
              variant="outline"
              className="mt-7 h-11 w-full rounded-xl border-black/[0.08] text-xs font-medium shadow-none hover:bg-black/[0.02]"
            >
              <span className="mr-2 text-sm font-bold">G</span>
              Continue with Google
            </Button>

            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-black/[0.06]" />

              <span className="text-[9px] text-[#0F0F14]/25">
                OR SIGN UP WITH EMAIL
              </span>

              <div className="h-px flex-1 bg-black/[0.06]" />
            </div>

            {/* API Error */}
            {apiError && (
              <div className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">
                {apiError}
              </div>
            )}

            {/* Success Message */}
            {successMessage && (
              <div className="mb-4 rounded-lg bg-green-50 px-3 py-2 text-xs text-green-600">
                {successMessage}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

              {/* Name */}
              <div>
                <Label className="text-xs font-semibold text-[#0F0F14]/70">
                  Full name
                </Label>

                <Input
                  placeholder="Nazrul Islam"
                  className="mt-2 h-11 rounded-xl border-black/[0.08] text-xs shadow-none focus-visible:border-[#6C5CE7] focus-visible:ring-[#6C5CE7]/15"
                  {...register("name", {
                    required: "Name is required",
                  })}
                />

                {errors.name && (
                  <p className="mt-1.5 text-[10px] text-red-500">
                    {errors.name.message}
                  </p>
                )}
              </div>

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
                <Label className="text-xs font-semibold text-[#0F0F14]/70">
                  Password
                </Label>

                <div className="relative mt-2">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a strong password"
                    className="h-11 rounded-xl border-black/[0.08] pr-11 text-xs shadow-none focus-visible:border-[#6C5CE7] focus-visible:ring-[#6C5CE7]/15"
                    {...register("password", {
                      required: "Password is required",
                      minLength: {
                        value: 8,
                        message: "Password must be at least 8 characters",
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

              {/* Terms */}
              <div className="flex items-start gap-2 pt-1">

                <Controller
                  name="terms"
                  control={control}
                  rules={{
                    required: "Please accept the terms",
                  }}
                  render={({ field }) => (
                    <Checkbox
                      id="terms"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      className="mt-0.5 h-4 w-4 rounded border-black/15 data-[state=checked]:border-[#6C5CE7] data-[state=checked]:bg-[#6C5CE7]"
                    />
                  )}
                />

                <Label
                  htmlFor="terms"
                  className="text-[10px] font-normal leading-5 text-[#0F0F14]/45"
                >
                  I agree to the{" "}
                  <Link
                    href="/terms"
                    className="font-medium text-[#6C5CE7] hover:underline"
                  >
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy"
                    className="font-medium text-[#6C5CE7] hover:underline"
                  >
                    Privacy Policy
                  </Link>
                  .
                </Label>
              </div>

              {/* Terms Error */}
              {errors.terms && (
                <p className="-mt-2 text-[10px] text-red-500">
                  {errors.terms.message}
                </p>
              )}

              {/* Submit */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="group h-11 w-full cursor-pointer rounded-xl bg-[#6C5CE7] text-xs font-semibold text-white shadow-lg shadow-[#6C5CE7]/20 hover:bg-[#5d4ed5] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting
                  ? "Creating account..."
                  : "Create account"}

                {!isSubmitting && (
                  <ArrowRight className="ml-2 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                )}
              </Button>
            </form>

            {/* Login Link */}
            <p className="mt-6 text-center text-xs text-[#0F0F14]/40">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-[#6C5CE7] hover:underline"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>

        {/* Product Showcase */}
        <div className="relative hidden overflow-hidden bg-[#f7f6ff] lg:block">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#6C5CE7]/10 blur-3xl" />

          <div className="relative flex h-full flex-col justify-center p-10">
            <div className="mx-auto max-w-md">

              <span className="inline-flex items-center gap-2 rounded-full border border-[#6C5CE7]/10 bg-white px-3 py-1.5 text-[9px] font-semibold text-[#6C5CE7] shadow-sm">
                <Sparkles className="h-3 w-3" />
                Built for better work
              </span>

              <h2 className="mt-6 text-3xl font-bold leading-tight tracking-[-0.04em] text-[#0F0F14]">
                One workspace.
                <br />
                <span className="text-[#6C5CE7]">
                  Endless possibilities.
                </span>
              </h2>

              <p className="mt-4 max-w-sm text-xs leading-6 text-[#0F0F14]/40">
                Bring your projects, people, tasks, and ideas together in one
                beautifully simple workspace.
              </p>

              {/* Feature Card */}
              <div className="mt-9 rounded-[26px] border border-black/[0.06] bg-white p-3 shadow-[0_25px_70px_rgba(15,15,20,0.10)]">
                <div className="rounded-[20px] bg-[#fafafd] p-5">

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[8px] uppercase tracking-[0.15em] text-black/25">
                        Workspace overview
                      </p>

                      <p className="mt-1 text-sm font-bold text-[#0F0F14]">
                        Your productivity hub
                      </p>
                    </div>

                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#6C5CE7]/10">
                      <Sparkles className="h-3.5 w-3.5 text-[#6C5CE7]" />
                    </div>
                  </div>

                  <div className="mt-5 space-y-2">
                    {[
                      "Organize your projects",
                      "Collaborate with your team",
                      "Automate repetitive work",
                      "Track your progress",
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-3 rounded-xl border border-black/[0.04] bg-white px-3 py-2.5"
                      >
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50">
                          <Check className="h-3 w-3 text-emerald-500" />
                        </div>

                        <span className="text-[10px] font-medium text-[#0F0F14]/55">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Progress */}
                  <div className="mt-3 rounded-2xl bg-[#6C5CE7] p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] text-white/50">
                        Workspace setup
                      </span>

                      <span className="text-[9px] font-bold text-white">
                        82%
                      </span>
                    </div>

                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/15">
                      <div className="h-full w-[82%] rounded-full bg-white" />
                    </div>
                  </div>

                </div>
              </div>

              <p className="mt-7 text-center text-[9px] text-[#0F0F14]/25">
                Join thousands of productive teams.
              </p>

            </div>
          </div>
        </div>
      </div>
    </main>
  );
}