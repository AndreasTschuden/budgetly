import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Saving Goal — Budgetly",
  description: "Set up a new saving goal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
