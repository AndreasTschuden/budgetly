"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod/dist/zod.js";
import { useState } from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { authClient } from "@/lib/auth-client";
import { resetPassword } from "@/lib/zod";
import { CircleCheck } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { z } from "zod";

type ResetPasswordType = z.infer<typeof resetPassword>;

const ResetPasswordForm = () => {
  const { executeRecaptcha } = useGoogleReCaptcha();
  const searchParams = useSearchParams();
  const ResetToken = searchParams.get("token");

  if (!ResetToken) {
    return (
      <div
        role="alert"
        className="p-4 text-red-700 bg-red-50 dark:bg-red-950 dark:text-red-200 rounded text-center"
      >
        Invalid or missing token. Please{" "}
        <Link
          href="/auth/forgot-password"
          className="underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 rounded px-1"
        >
          request a new password reset link
        </Link>
        .
      </div>
    );
  }

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [send, setSend] = useState(false);

  const onSubmit = async (formData: ResetPasswordType) => {
    setLoading(true);
    setError(null);

    if (!executeRecaptcha) {
      setError("ReCAPTCHA ist noch nicht geladen. Bitte erneut versuchen.");
      setLoading(false);
      return;
    }

    const token = await executeRecaptcha("resetPassword");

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

    const { password, confirmPassword } = formData;

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }
    const { data, error } = await authClient.resetPassword({
      newPassword: password,
      token: ResetToken,
    });
    if (error) {
      setError("Failed to reset password. Please try again. " + error.message);
      setLoading(false);
      return;
    } else {
      console.log("Password reset successful");
    }

    setSend(true);
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordType>({
    resolver: zodResolver(resetPassword),
  });

  if (send) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="p-4 text-green-700 bg-green-50 dark:bg-green-950 dark:text-green-200 rounded text-center flex flex-col items-center gap-2"
      >
        <CircleCheck aria-hidden="true" />
        <p>
          Password reset successful. You can now{" "}
          <Link
            href="/auth/signin"
            className="underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 rounded px-1"
          >
            log in with your new password
          </Link>
          .
        </p>
      </div>
    );
  }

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
          {loading ? "Resetting..." : "Reset Password"}
        </Button>
      </Field>
    </form>
  );
};

export default ResetPasswordForm;
