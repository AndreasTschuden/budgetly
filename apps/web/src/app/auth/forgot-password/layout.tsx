import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Forgot Password?",
  description: "This page is used for requesting a password reset",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
1;
