"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod/dist/zod.js";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { forgotPassword } from "@/lib/zod";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { authClient } from "@/lib/auth-client";
import { CircleCheck } from "lucide-react";
import { z } from "zod";

type ForgotPasswordType = z.infer<typeof forgotPassword>;

const ForgotPasswordForm = () => {
  const { executeRecaptcha } = useGoogleReCaptcha();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [send, setSend] = useState(false);

  const onSubmit = async (formData: ForgotPasswordType) => {
    setLoading(true);
    setError(null);

    if (!executeRecaptcha) {
      setError("ReCAPTCHA ist noch nicht geladen. Bitte erneut versuchen.");
      setLoading(false);
      return;
    }

    const token = await executeRecaptcha("forgotPassword");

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

    const { email } = formData;

    const { data, error } = await authClient.requestPasswordReset({
      email: email,
      redirectTo: `${process.env.NEXT_PUBLIC_URL}/auth/reset-password`,
    });

    if (error) {
      setError("Failed to send password reset email. Please try again.");
      return;
    } else {
      console.log("Password reset email sent successfully");
    }

    setSend(true);
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordType>({
    resolver: zodResolver(forgotPassword),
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
          If an account with that email exists, a password reset link has been
          sent.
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

      {/* Submit Button */}
      <Field>
        <Button
          type="submit"
          disabled={loading}
          className="w-full bg-black text-white"
          aria-busy={loading}
        >
          {loading ? "Sending..." : "Send Reset Link"}
        </Button>
      </Field>
    </form>
  );
};

export default ForgotPasswordForm;
