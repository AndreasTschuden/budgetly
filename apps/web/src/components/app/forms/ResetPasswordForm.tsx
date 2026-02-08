"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod/dist/zod.js";
import { use, useState } from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { authClient } from "@/lib/auth-client";
import { resetPassword } from "@/lib/zod";
import { CircleCheck } from "lucide-react";
import { useSearchParams } from "next/navigation";

const ResetPasswordForm = () => {
  const { executeRecaptcha } = useGoogleReCaptcha();
  const searchParams = useSearchParams();
  const ResetToken = searchParams.get("token");

  if (!ResetToken) {
    return (
      <div className="p-4 text-red-700 rounded text-center">
        Invalid or missing token. Please request a new password reset link.
      </div>
    );
  }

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
      <div>
        <div className="p-4 text-green-700 rounded text-center flex flex-col items-center gap-2">
          <CircleCheck />
          Password reset successful. You can now log in with your new password.
        </div>
        <Button>
          <Link href="/auth/signin">Go to Login</Link>
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Field>
        <FieldLabel htmlFor="password">Password</FieldLabel>
        <Input
          id="password"
          type="password"
          placeholder="••••••••"
          autoComplete="new-password"
          {...register("password")}
          className={errors.password ? "border-red-500" : ""}
        />
        {errors.password && (
          <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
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
          {...register("confirmPassword")}
          className={errors.confirmPassword ? "border-red-400" : ""}
        />
        {errors.confirmPassword && (
          <p className="text-red-500 text-sm mt-1">
            {errors.confirmPassword.message}
          </p>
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
          {loading ? "Loading..." : "Reset Password"}
        </Button>
      </Field>

      {/* Sign up link */}
    </form>
  );
};

export default ResetPasswordForm;
