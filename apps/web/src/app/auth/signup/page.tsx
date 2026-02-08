import React from "react";
import { Signup } from "@/components/app/forms/SignupForm";
import { FieldGroup, Field, FieldDescription } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const SignupPage = () => {
  return (
    <FieldGroup>
      <div className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-2xl font-bold">Create an account</h1>
        <p className="text-muted-foreground text-sm text-balance">
          Enter your details below to create your account
        </p>
      </div>

      <Signup />

      <Field>
        <FieldDescription className="text-center flex gap-1 justify-center">
          Already have an account?
          <Link
            href="/auth/signin"
            className="underline underline-offset-4 onclick"
          >
            Sign In
          </Link>
        </FieldDescription>
      </Field>
    </FieldGroup>
  );
};

export default SignupPage;
