import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Forgot Password — Budgetly",
  description: "Request a password reset for your account",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
1;
