"use client";

import { Field } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

export function EmailVerifyCard() {
  return (
    <Field className="p-6 bg-white max-w-md mx-auto flex flex-col items-center justify-center text-center">
      <h2 className="text-2xl font-semibold mb-3">Verify Your Email</h2>
      <p className="text-gray-700 mb-6">
        A verification email has been sent to your email address. Please check
        your inbox and click the link to verify your account.
      </p>
      <Button
        variant="default"
        onClick={() => (window.location.href = "/login")}
      >
        Go to Log In
      </Button>
    </Field>
  );
}
