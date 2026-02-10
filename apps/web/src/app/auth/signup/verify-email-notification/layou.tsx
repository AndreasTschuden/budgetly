import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verify Email Notification",
  description:
    "This page is used to inform the user that a verification email has been sent",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
