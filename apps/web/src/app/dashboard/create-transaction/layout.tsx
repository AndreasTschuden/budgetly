import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create a Transaction",
  description:
    "This page is used to create a transaction (income, expense)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
