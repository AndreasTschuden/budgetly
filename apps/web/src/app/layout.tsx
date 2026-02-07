import { Inter } from "next/font/google";
import "./globals.css";
import  ReCaptchaProvider  from "@/components/app/ReCaptchaProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// tailwindcss classes:
// font-normal = inter regular
// font-medium = inter medium
// font-bold = inter bold

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={inter.variable}
      >
        <ReCaptchaProvider>
          {children}
        </ReCaptchaProvider>
      </body>
    </html>
  );
}
