"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import toast from "react-hot-toast";

import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
} from "lucide-react";

import { login } from "@/services/auth.service";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginForm() {
  const router = useRouter();

  const [showPassword, setShowPassword] =
    useState(false);

  const {
    register,
    handleSubmit,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(data: LoginFormData) {
    try {
      await login(data);

      toast.success("Welcome back!");

      router.push("/dashboard");
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ??
          "Login failed."
      );
    }
  }

  return (
    <Card className="border-0 bg-transparent shadow-none">

      <CardContent className="space-y-8 p-0">

        <div className="text-center">

          <h2 className="text-4xl font-black">
            Welcome Back
          </h2>

          <p className="mt-3 text-slate-500">
            Continue your writing journey.
          </p>

        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6"
        >

          <div>

            <Label className="mb-2 block">
              Email Address
            </Label>

            <div className="relative">

              <Mail className="absolute left-4 top-4 h-5 w-5 text-slate-400" />

              <Input
                type="email"
                placeholder="you@example.com"
                {...register("email")}
                className="h-12 pl-12"
              />

            </div>

            {errors.email && (
              <p className="mt-2 text-sm text-red-500">
                {errors.email.message}
              </p>
            )}

          </div>

          <div>

            <Label className="mb-2 block">
              Password
            </Label>

            <div className="relative">

              <Lock className="absolute left-4 top-4 h-5 w-5 text-slate-400" />

              <Input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="Enter your password"
                {...register("password")}
                className="h-12 pl-12 pr-12"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                className="absolute right-4 top-4 text-slate-500 transition hover:text-violet-600"
              >

                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}

              </button>

            </div>

            {errors.password && (
              <p className="mt-2 text-sm text-red-500">
                {errors.password.message}
              </p>
            )}

          </div>

          <Button
            className="h-12 w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-base font-semibold transition hover:scale-[1.02]"
            disabled={isSubmitting}
          >

            {isSubmitting
              ? "Logging in..."
              : "Login"}

            {!isSubmitting && (
              <ArrowRight className="ml-2 h-4 w-4" />
            )}

          </Button>

        </form>

        <div className="text-center text-sm text-slate-600">

          Don't have an account?{" "}

          <Link
            href="/register"
            className="font-semibold text-violet-600 transition hover:text-violet-700"
          >
            Create one
          </Link>

        </div>

      </CardContent>

    </Card>
  );
}