import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create recurring transaction — Budgetly",
  description: "Add a recurring transaction",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
