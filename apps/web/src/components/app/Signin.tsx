"use client";

import { signInAction } from "@/app/actions/auth";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signinUser } from "@/lib/zod";
import { SignInFormData } from "@/lib/zod";
import { useState } from "react";
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';

import {
    useExecuteReCaptcha,
    useSkipInjectionDelay,
} from '@rusted/react-recaptcha-v3'
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function Signin() {

  const { executeRecaptcha } = useGoogleReCaptcha();
  console.log("HOOK RESULT:", useGoogleReCaptcha());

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
  }else {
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
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      {/* Email */}
      <Field>
        <FieldLabel htmlFor="email">Email</FieldLabel>
        <Input
          id="email"
          type="email"
          placeholder="your@email.com"
          {...register("email")}
          className={errors.email ? "border-red-500" : ""}
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
        )}
      </Field>

      {/* Password */}
      <Field>
        <div className="flex items-center justify-between">
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <a
            href="#"
            className="text-sm underline-offset-4 hover:underline"
          >
            Forgot your password?
          </a>
        </div>
        <Input
          id="password"
          type="password"
          placeholder="••••••••"
          {...register("password")}
          className={errors.password ? "border-red-500" : ""}
        />
        {errors.password && (
          <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
        )}
      </Field>

      {/* General Error */}
      {error && (
        <p className="text-red-500 text-sm text-center">{error}</p>
      )}

      {/* Submit Button */}
      <Field>
        <Button type="submit" disabled={loading} className="w-full bg-black text-white">
          {loading ? "Loading..." : "Log In"}
        </Button>
      </Field>

      {/* Sign up link */}
    </form>
  );
}