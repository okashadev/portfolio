import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Okasha Hashim | Full-Stack Web Developer",
    template: "%s | Okasha Hashim",
  },
  description:
    "Portfolio of Okasha Hashim, Full-Stack Web Developer specializing in Next.js, React, Node.js, Laravel, PostgreSQL, and scalable web solutions.",
  keywords: [
    "Okasha Hashim",
    "Full-Stack Web Developer",
    "Web Developer",
    "React Developer",
    "Next.js Developer",
    "Laravel Developer",
    "Frontend Developer",
    "Software Engineer Portfolio",
  ],
  authors: [{ name: "Okasha Hashim" }],
  creator: "Okasha Hashim",
  metadataBase: new URL("https://okashahashim-portfolio.vercel.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://okashahashim-portfolio.vercel.app",
    title: "Okasha Hashim | Full-Stack Web Developer",
    description:
      "Crafting high-performance web applications using Next.js, React, Laravel, and PostgreSQL.",
    siteName: "Okasha Hashim Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Okasha Hashim | Full-Stack Web Developer",
    description:
      "Crafting high-performance web applications using Next.js, React, Laravel, and PostgreSQL.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#030712] text-white">
        {children}
        <Analytics />
      </body>
    </html>
  );
}