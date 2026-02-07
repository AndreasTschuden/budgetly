import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";
import { nextCookies } from "better-auth/next-js";
import { hashPassword, verifyPassword } from "./password";
import { create } from "domain";
const connectionString = `${process.env.DATABASE_URL}`;

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql", // or "mysql", "sqlite"
  }),
  emailAndPassword: {
    enabled: true,
    password: {
      hash: hashPassword,
      verify: verifyPassword,
    },
  },
  //  events: {
  //   async onUserCreated({ user }) {
  //     await prisma.users.create({
  //       data: {
  //         id: user.id,
  //         firstname: "",   // Platzhalter
  //         lastname: "",
  //         age: 0,
  //         created_at: new Date(),
  //         updated_at: new Date(),
  //       },
  //     });
  //   },
  // },
  //   socialProviders: {
  //     microsoft: {
  //       clientId: process.env.MICROSOFT_CLIENT_ID!,
  //       clientSecret: process.env.MICROSOFT_CLIENT_SECRET!,
  //       tenantId: process.env.MICROSOFT_TENANT_ID,
  //     }
  //   },
  plugins: [nextCookies()],
});
