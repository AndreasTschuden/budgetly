import React from "react";
import ResetPasswordForm from "@/components/app/forms/ResetPasswordForm";
import { Field, FieldDescription, FieldGroup } from "@/components/ui/field";
import Link from "next/link";

const ResetPasswordPage = () => {
  return (
    <FieldGroup>
      <div className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-2xl font-bold">Reset your password</h1>
        <p className="text-muted-foreground text-sm text-balance">
          Enter your new password below
        </p>
      </div>
      <ResetPasswordForm />
      <Field>
        <FieldDescription className="text-center flex gap-1 justify-center">
          <Link
            href="/auth/signin"
            className="underline underline-offset-4 onclick"
          >
            Got to Login
          </Link>
        </FieldDescription>
      </Field>
    </FieldGroup>
  );
};

export default ResetPasswordPage;
