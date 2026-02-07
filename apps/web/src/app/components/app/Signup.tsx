"use client";

import { signUpAction } from "@/app//actions/auth";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SignUpFormData } from "@/lib/zod";
import { signupUser } from "@/lib/zod";
import { useState } from "react";

export function Signup() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormData>({ resolver: zodResolver(signupUser) });

  const onSubmit = async (data: SignUpFormData) => {
    setLoading(true);
    setError(null);
    try {
      await signUpAction(data);
    } catch (err: unknown) {
      const maybeError = err as { message?: string } | undefined;
      setError(maybeError?.message || "An unexpected error occurred during Sign up.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 w-96"
    >
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col">
          <input
            {...register("firstname")}
            type="text"
            placeholder="First Name"
             className={`${
            errors.firstname ? "border-red-500" : "border-slate-300"
          } w-full border-2 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent `}
          />
          {errors.firstname && (
            <p className="text-red-500 text-sm mt-1">
              {errors.firstname.message}
            </p>
          )}
        </div>

        <div className="flex flex-col">
          <input
            {...register("lastname")}
            type="text"
            placeholder="Last Name"
            className={`${
            errors.lastname ? "border-red-500" : "border-slate-300"
          } w-full border-2 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent `}
          />
          {errors.lastname && (
            <p className="text-red-500 text-sm mt-1">
              {errors.lastname.message}
            </p>
          )}
        </div>
      </div>
      <input
        {...register("email")}
        type="email"
        name="email"
        placeholder="Email"
        required
        autoComplete="email"
        className={`${
            errors.email ? "border-red-500" : "border-slate-300"
          } w-full border-2 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent `}
      />
      {errors.email && (
        <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
      )}
      <input
        {...register("password")}
        type="password"
        name="password"
        placeholder="Password"
        required
        autoComplete="new-password"
        className={`${
            errors.password ? "border-red-500" : "border-slate-300"
          } w-full border-2 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent `}
      />
      {errors.password && (
        <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
      )}
      <input
        {...register("confirmPassword")}
        type="password"
        name="confirmPassword"
        placeholder="Confirm Password"
        required
        autoComplete="new-password"
         className={`${
            errors.confirmPassword ? "border-red-500" : "border-slate-300"
          } w-full border-2 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent `}
      />
      {errors.confirmPassword && (
        <p className="text-red-500 text-sm mt-1">
          {errors.confirmPassword.message}
        </p>
      )}
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white rounded-md px-4 py-2 text-sm font-medium  hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
      >
        {loading ? "Loading..." : "Sign Up"}
      </button>
    </form>
  );
}
