import React from "react";
import ForgotPasswordForm from "@/components/app/forms/ForgotPasswordForm";
import { Field, FieldDescription, FieldGroup } from "@/components/ui/field";
import Link from "next/link";

const ForgotPasswordPage = () => {
  return (
    <FieldGroup>
      <div className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-2xl font-bold">Forgot your password?</h1>
        <p className="text-muted-foreground text-sm text-balance">
          Enter your email below to reset your password
        </p>
      </div>
      <ForgotPasswordForm />
      <Field>
        <FieldDescription className="text-center flex gap-1 justify-center">
          <Link
            href="/auth/signin"
            className="underline underline-offset-4 onclick"
          >
            Go Back
          </Link>
        </FieldDescription>
      </Field>
    </FieldGroup>
  );
};

export default ForgotPasswordPage;
