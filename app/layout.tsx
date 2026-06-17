import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "in-hq // dashboard",
  description:
    "live dashboard for the invention noveltyhq founder hacker house — cohort activity, what shipped, and the resident feed.",
  metadataBase: new URL("https://dash.inventionnovelty.com"),
  openGraph: {
    title: "in-hq // dashboard",
    description:
      "live dashboard for the invention noveltyhq founder hacker house — cohort activity, what shipped, and the resident feed.",
    type: "website",
  },
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
