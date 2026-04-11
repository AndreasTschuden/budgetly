"use client";

import { signInAction } from "@/actions/auth";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signinUser } from "@/lib/zod";
import { SignInFormData } from "@/lib/zod";
import { useState } from "react";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export function Signin() {
  const { executeRecaptcha } = useGoogleReCaptcha();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInFormData>({
    resolver: zodResolver(signinUser),
  });

  const onSubmit = async (data: SignInFormData) => {
    setLoading(true);
    setError(null);

    if (!executeRecaptcha) {
      setError("ReCAPTCHA ist noch nicht geladen. Bitte erneut versuchen.");
      setLoading(false);
      return;
    }

    const token = await executeRecaptcha("signin");

    if (!token) {
      setError("ReCAPTCHA konnte kein Token erzeugen");
      setLoading(false);
      return;
    }

    const response = await fetch("/api/verify-recaptcha", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    });

    const result = await response.json();

    if (!result.success) {
      setError("ReCAPTCHA verification failed");
      setLoading(false);
      return;
    } else {
      console.log("ReCAPTCHA verification succeeded with score:", result);
    }

    try {
      await signInAction(data);
    } catch (err: unknown) {
      const maybeError = err as { message?: string };
      if (maybeError?.message !== "NEXT_REDIRECT") {
        setError(maybeError?.message || "Sign in failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4"
      noValidate
    >
      {/* General Error */}
      {error && (
        <div
          role="alert"
          className="text-red-700 bg-red-50 dark:bg-red-950 dark:text-red-200 p-3 rounded-md text-sm"
          id="form-error"
        >
          {error}
        </div>
      )}

      {/* Email */}
      <Field>
        <FieldLabel htmlFor="email">Email</FieldLabel>
        <Input
          id="email"
          type="email"
          placeholder="your@email.com"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email")}
        />
        {errors.email && (
          <FieldError id="email-error">{errors.email.message}</FieldError>
        )}
      </Field>

      {/* Password */}
      <Field>
        <div className="flex items-center justify-between">
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Link
            href="/auth/forgot-password"
            className="text-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 rounded px-1"
          >
            Forgot your password?
          </Link>
        </div>
        <Input
          id="password"
          type="password"
          placeholder="••••••••"
          aria-invalid={!!errors.password}
          aria-describedby={errors.password ? "password-error" : undefined}
          {...register("password")}
        />
        {errors.password && (
          <FieldError id="password-error">{errors.password.message}</FieldError>
        )}
      </Field>

      {/* Submit Button */}
      <Field>
        <Button
          type="submit"
          disabled={loading}
          className="w-full bg-black text-white"
          aria-busy={loading}
        >
          {loading ? "Logging in..." : "Log In"}
        </Button>
      </Field>
            <p className="text-xs text-gray-500 mt-2 text-center">
          This site is protected by reCAPTCHA and the{" "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Google Privacy Policy
          </a>{" "}
          and{" "}
          <a
            href="https://policies.google.com/terms"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Terms of Service
          </a>{" "}
          apply.
        </p>
    </form>
  );
}
