import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign Up — Budgetly",
  description: "Create a new Budgetly account",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
