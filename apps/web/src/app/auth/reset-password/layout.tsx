import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reset Password",
  description: "This page is used for reseting a users password",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
1;
