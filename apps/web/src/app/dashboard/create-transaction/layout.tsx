import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Transaction — Budgetly",
  description: "Create a new income or expense transaction",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
