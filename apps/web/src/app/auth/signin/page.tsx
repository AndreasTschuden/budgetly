"use client";

import { Signin } from "@/components/app/forms/SigninForm";
import GoogleSignIn from "@/components/app/GoogleSignIn";
import { FieldGroup, Field, FieldDescription } from "@/components/ui/field";

import Link from "next/link";

const Login = () => {
  return (
    <FieldGroup>
      <div className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-2xl font-bold">Login to your account</h1>
        <p className="text-muted-foreground text-sm text-balance">
          Enter your email below to login to your account
        </p>
      </div>
      <Signin />
      <GoogleSignIn />
      
      <Field>
        <FieldDescription className="text-center flex gap-1 justify-center">
          Don&apos;t have an account?
          <Link
            href="/auth/signup"
            className="underline underline-offset-4 onclick"
          >
            Sign Up
          </Link>
        </FieldDescription>
      </Field>
    </FieldGroup>
  );
};

export default Login;
