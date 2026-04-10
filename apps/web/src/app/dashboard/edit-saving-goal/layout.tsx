import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Edit Saving Goal — Budgetly",
  description: "Edit an existing saving goal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
