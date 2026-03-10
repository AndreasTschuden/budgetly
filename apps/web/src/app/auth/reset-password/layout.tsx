import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reset Password — Budgetly",
  description: "Reset your account password.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
1;
