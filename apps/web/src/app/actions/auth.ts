"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function signUpAction(data : { firstname: string, lastname: string, email: string, password: string, confirmPassword: string }) {
  const { firstname, lastname, email, password, confirmPassword }  = data;
  const name = `${firstname} ${lastname}`;

  if (password !== confirmPassword) {
    throw new Error("Passwords do not match");
  }

  await auth.api.signUpEmail({
    body: {
      email,
      password,
      name,
    },
  });

  const session = await auth.api.getSession({
    headers: await headers(), 
  });

  if (!session) {
    throw new Error("No session found after sign-up");
  }
  
  await prisma.users.create({
    data: {
      id: session.user.id,
      email : email,
      firstname : firstname,
      lastname : lastname,
      created_at: new Date(),
      updated_at: new Date(),
    },
  });

  redirect("/");
}

export async function signInAction(data: { email: string; password: string }) {
  const { email, password } = data;

  try {
    await auth.api.signInEmail({
      body: {
        email,
        password,
      },
    });
  } catch (err: unknown) {
    console.error("Sign-in error:", err);
    // If it's a known auth error → redirect to error page
    const maybeAuthError = err as { code?: string } | undefined;
    if (maybeAuthError?.code === "INVALID_CREDENTIALS") {
      redirect("/error?message=Invalid email or password");
    }
    // Otherwise → let Next.js handle it via error.tsx
    if (err instanceof Error) {
      throw err;
    } else {
      throw new Error(String(err));
    }
  }
  redirect("/");
}

export async function signOutAction() {
  await auth.api.signOut({
    headers: await headers(), // need headers to sign out the current session
  });
  redirect("/");
}
