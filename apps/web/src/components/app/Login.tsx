"use client";

import React from "react";
import { Signin } from "@/components/app/Signin";
import { FieldGroup, FieldSeparator } from "@/components/ui/field";
import { Field, FieldDescription } from "@/components/ui/field";
import { Signup } from "./Signup";
import { EmailVerifyCard } from "./EmailVerifyCard";
import { Button } from "../ui/button";

const Login = () => {
  const [switchLogin, setSwitchLogin] = React.useState(true);
  const [signUpSubmitted, setSignUpSubmitted] = React.useState(false);

  if (signUpSubmitted) {
    return <EmailVerifyCard />;
  }

  return (
    <FieldGroup>
      <div className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-2xl font-bold">
          {switchLogin ? "Login to your account" : "Create an account"}
        </h1>
        <p className="text-muted-foreground text-sm text-balance">
          {switchLogin
            ? "Enter your email below to login to your account"
            : "Enter your details below to create an account"}
        </p>
      </div>
      {switchLogin ? (
        <Signin />
      ) : (
        <Signup setSignUpSubmitted={setSignUpSubmitted} />
      )}
      {switchLogin && (
        <>
          <FieldSeparator>Or continue with</FieldSeparator>
          <Field>
            <Button
              variant="outline"
              type="button"
              className="flex flex-row items-center justify-center gap-2 w-full"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path
                  d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                  fill="currentColor"
                />
              </svg>
              Sign up with Google
            </Button>
          </Field>
        </>
      )}
      <Field>
        <FieldDescription className="text-center">
          {switchLogin
            ? "Don't have an account? "
            : "Already have an account? "}
          <button
            className="underline underline-offset-4 onclick"
            onClick={() => setSwitchLogin(!switchLogin)}
          >
            {switchLogin ? "Sign up" : "Sign in"}
          </button>
        </FieldDescription>
      </Field>
    </FieldGroup>
  );
};

export default Login;
