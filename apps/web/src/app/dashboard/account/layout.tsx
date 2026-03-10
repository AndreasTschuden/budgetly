import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Account — Budgetly",
  description: "View and edit your profile and account settings",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
