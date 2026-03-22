import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Monthly Fixed Cost — Budgetly",
  description: "Add a recurring monthly fixed cost",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
