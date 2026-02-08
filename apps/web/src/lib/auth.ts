import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";
import { nextCookies } from "better-auth/next-js";
import { hashPassword, verifyPassword } from "./password";
import { create } from "domain";
import { Resend } from "resend";

const connectionString = `${process.env.DATABASE_URL}`;

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const resend = new Resend(process.env.RESEND_API_KEY!);

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql", // or "mysql", "sqlite"
  }),

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    sendResetPassword: async ({ user, url, token }, request) => {
      const result = await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL!,
        to: `${user.email}`,
        subject: "Verify your email address",
        text: `Click the link to verify your email: ${url}`,
        html: `<p>Click the link to verify your email: <a href="${url}">${url}</a></p>`,
      });
    },
    password: {
      hash: hashPassword,
      verify: verifyPassword,
    },
  },
  emailVerification: {
    sendVerificationEmail: async ({ user, url }) => {
      // console.log("Sending verification email to", user.email);
      const result = await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL!,
        to: `${user.email}`,
        subject: "Verify your email address",
        text: `Click the link to verify your email: ${url}`,
        html: `<p>Click the link to verify your email: <a href="${url}">${url}</a></p>`,
      });
      // console.log(`Verification email sent to ${user.email}`, result);
    },
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
  },
  //   socialProviders: {
  //     microsoft: {
  //       clientId: process.env.MICROSOFT_CLIENT_ID!,
  //       clientSecret: process.env.MICROSOFT_CLIENT_SECRET!,
  //       tenantId: process.env.MICROSOFT_TENANT_ID,
  //     }
  //   },
  plugins: [nextCookies()],
});
