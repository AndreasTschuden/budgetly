import type { Metadata } from "next";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "Signup - Budgetly",
  description: "Signup to your Budgetly account",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
