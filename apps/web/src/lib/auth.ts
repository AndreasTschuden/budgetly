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
    sendResetPassword: async ({ user, url }) => {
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
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  databaseHooks: {
    account: {
      create: {
        after: async (account) => {
          if (account.providerId === "google") {
            const user = await prisma.user.findUnique({
              where: { id: account.userId },
            });

            if (user) {
              await prisma.users.create({
                data: {
                  id: user.id,
                  email: user.email,
                  firstname: user.name?.split(" ")[0] || "",
                  lastname: user.name?.split(" ")[1] || "",
                  created_at: new Date(),
                  updated_at: new Date(),
                },
              });
            }
          }
        },
      },
    },
  },
  plugins: [nextCookies()],
});
