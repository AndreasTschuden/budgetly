import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Notifications — Budgetly",
  description: "View your account notifications",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
