"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod/dist/zod.js";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { forgotPassword } from "@/lib/zod";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { authClient } from "@/lib/auth-client";
import { auth } from "@/lib/auth";
import { CircleCheck } from "lucide-react";

const ForgotPasswordForm = () => {
  const { executeRecaptcha } = useGoogleReCaptcha();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [send, setSend] = useState(false);

  const onSubmit = async (formData: any) => {
    setLoading(true);
    setError(null);

    if (!executeRecaptcha) {
      setError("ReCAPTCHA ist noch nicht geladen. Bitte erneut versuchen.");
      setLoading(false);
      return;
    }

    const token = await executeRecaptcha("forgot-password");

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
      <div className="p-4 text-green-700 rounded text-center flex flex-col items-center gap-2">
        <CircleCheck />
        If an account with that email exists, a password reset link has been
        sent.
      </div>
    );
  }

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
      {error && <p className="text-red-500 text-sm text-center">{error}</p>}
      {/* Submit Button */}
      <Field>
        <Button
          type="submit"
          disabled={loading}
          className="w-full bg-black text-white"
        >
          {loading ? "Loading..." : "Send Reset Link"}
        </Button>
      </Field>

      {/* Sign up link */}
    </form>
  );
};

export default ForgotPasswordForm;
