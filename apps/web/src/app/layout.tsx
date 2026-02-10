import { Inter } from "next/font/google";
import "./globals.css";
import ReCaptchaProvider from "@/components/app/ReCaptchaProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// tailwindcss classes:
// font-normal = inter regular
// font-medium = inter medium
// font-bold = inter bold

export const metadata = {
  title: "TradePortal",
  description: "A secure trading portal for managing your account",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={inter.variable}>
        <a href="#main-content" className="sr-only focus:not-sr-only">
          Skip to main content
        </a>
        <ReCaptchaProvider>{children}</ReCaptchaProvider>
        <div
          id="aria-live"
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="sr-only"
        />
      </body>
    </html>
  );
}
