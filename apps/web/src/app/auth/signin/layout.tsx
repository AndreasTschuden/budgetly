import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In — Budgetly",
  description: "Sign in to your Budgetly account",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
