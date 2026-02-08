import type { Metadata } from "next";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "Signin - Budgetly",
  description: "Sigin to your TradePortal account",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
