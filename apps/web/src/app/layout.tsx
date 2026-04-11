import { Inter, Geist } from "next/font/google";
import "./globals.css";
import ReCaptchaProvider from "@/components/app/ReCaptchaProvider";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
	subsets: ["latin"],
	variable: "--font-inter",
});

// tailwindcss classes:
// font-normal = inter regular
// font-medium = inter medium
// font-bold = inter bold

export const metadata = {
	title: "Budgetly",
	description: "Manage your personal finances.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className={cn("font-sans", geist.variable)}>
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
