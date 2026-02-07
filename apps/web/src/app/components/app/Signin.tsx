"use client";

import { signInAction } from "@/app//actions/auth";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signinUser } from "@/lib/zod";
import { SignInFormData } from "@/lib/zod";
import { useState } from "react";

export function Signin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInFormData>({ resolver: zodResolver(signinUser) });

  const onSubmit = async (data: SignInFormData) => {
    setLoading(true);
    setError(null);
    try {
      await signInAction(data);
    } catch (err: unknown) {
      const maybeError = err as { message?: string } | undefined;
      setError(maybeError?.message || "An unexpected error occurred during Sign in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 w-64"
    >
      <input
        {...register("email")}
        type="email"
        name="email"
        placeholder="Email"
        required
        className={`${
            errors.email ? "border-red-500" : "border-slate-300"
          } w-full border-2 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent `}
      />
      {errors.email && (
        <p className="text-red-500 text-sm">{errors.email.message}</p>
      )}
      <input
        {...register("password")}
        type="password"
        name="password"
        placeholder="Password"
        required
         className={`${
            errors.password ? "border-red-500" : "border-slate-300"
          } w-full border-2 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent `}
      />
      {errors.password && (
        <p className="text-red-500 text-sm">{errors.password.message}</p>
      )}
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white rounded-md px-4 py-2 text-sm font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
      >
        {loading ? "Loading..." : "Sign In"}
      </button>
    </form>
  );
}
