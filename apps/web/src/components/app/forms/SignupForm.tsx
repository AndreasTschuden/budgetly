"use client";

import { signUpAction } from "@/actions/auth";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SignUpFormData } from "@/lib/zod";
import { signupUser } from "@/lib/zod";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

export function Signup() {
  const { executeRecaptcha } = useGoogleReCaptcha();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signupUser),
  });

  const onSubmit = async (data: SignUpFormData) => {
    setLoading(true);
    setError(null);

    if (!executeRecaptcha) {
      setError("ReCAPTCHA ist noch nicht geladen. Bitte erneut versuchen.");
      setLoading(false);
      return;
    }

    const token = await executeRecaptcha("signup");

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
      await signUpAction(data);
    } catch (err: unknown) {
      const maybeError = err as { message?: string } | undefined;
      if (maybeError?.message === "NEXT_REDIRECT") {
        return;
      }
      setError(
        maybeError?.message || "An unexpected error occurred during Sign up.",
      );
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

      {/* First + Last Name */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field>
          <FieldLabel htmlFor="firstname">First Name</FieldLabel>
          <Input
            id="firstname"
            placeholder="First Name"
            aria-invalid={!!errors.firstname}
            aria-describedby={errors.firstname ? "firstname-error" : undefined}
            {...register("firstname")}
          />
          {errors.firstname && (
            <FieldError id="firstname-error">
              {errors.firstname.message}
            </FieldError>
          )}
        </Field>

        <Field>
          <FieldLabel htmlFor="lastname">Last Name</FieldLabel>
          <Input
            id="lastname"
            placeholder="Last Name"
            aria-invalid={!!errors.lastname}
            aria-describedby={errors.lastname ? "lastname-error" : undefined}
            {...register("lastname")}
          />
          {errors.lastname && (
            <FieldError id="lastname-error">
              {errors.lastname.message}
            </FieldError>
          )}
        </Field>
      </div>

      {/* Email */}
      <Field>
        <FieldLabel htmlFor="email">Email</FieldLabel>
        <Input
          id="email"
          type="email"
          placeholder="your@email.com"
          autoComplete="email"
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
        <FieldLabel htmlFor="password">Password</FieldLabel>
        <Input
          id="password"
          type="password"
          placeholder="••••••••"
          autoComplete="new-password"
          aria-invalid={!!errors.password}
          aria-describedby={errors.password ? "password-error" : undefined}
          {...register("password")}
        />
        {errors.password && (
          <FieldError id="password-error">{errors.password.message}</FieldError>
        )}
      </Field>

      {/* Confirm Password */}
      <Field>
        <FieldLabel htmlFor="confirmPassword">Confirm Password</FieldLabel>
        <Input
          id="confirmPassword"
          type="password"
          placeholder="••••••••"
          autoComplete="new-password"
          aria-invalid={!!errors.confirmPassword}
          aria-describedby={
            errors.confirmPassword ? "confirmPassword-error" : undefined
          }
          {...register("confirmPassword")}
        />
        {errors.confirmPassword && (
          <FieldError id="confirmPassword-error">
            {errors.confirmPassword.message}
          </FieldError>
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
          {loading ? "Creating account..." : "Sign Up"}
        </Button>
      </Field>
    </form>
  );
}
