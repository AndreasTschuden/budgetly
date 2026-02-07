"use client";

import React from 'react'
import { Signin } from "@/components/app/Signin"
import { FieldGroup } from "@/components/ui/field"
import {
  Field,
  FieldDescription,
} from "@/components/ui/field";
import { Signup } from './Signup';
import { HandCoins, PiggyBank } from 'lucide-react';

const Login = () => {

    const [switchLogin, setSwitchLogin] = React.useState(true)

  return (
    <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
            
            <PiggyBank strokeWidth={1}className='w-24 h-24' />
          <h1 className="text-2xl font-bold">{switchLogin ? "Login to your account" : "Create an account"}</h1>
          <p className="text-muted-foreground text-sm text-balance">
            {switchLogin ? "Enter your email below to login to your account" : "Enter your details below to create an account"}
          </p>
        </div>
        {switchLogin ? <Signin /> : <Signup />}
          <Field>
        <FieldDescription className="text-center">
          {switchLogin ? "Don't have an account? " : "Already have an account? "}
          <button className="underline underline-offset-4 onclick" onClick={() => setSwitchLogin(!switchLogin)}>
           {switchLogin ? "Sign up" : "Sign in"}
          </button>
        </FieldDescription>
      </Field>
    </FieldGroup>
  )
}

export default Login