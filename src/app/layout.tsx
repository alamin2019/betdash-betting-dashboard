import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { BettingProvider } from "@/context/BettingContext";
import Header from "@/components/Header";
import BettingSlip from "@/components/BettingSlip";
import "@/styles/globals.scss";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "BetDash - Professional Betting Dashboard",
  description: "A modern betting dashboard built with Next.js 14, TypeScript, and SCSS. Place bets on football matches with real-time odds and comprehensive betting slip management.",
  keywords: "betting, football, sports, odds, dashboard, Next.js, TypeScript",
  authors: [{ name: "BetDash Team" }],
  openGraph: {
    title: "BetDash - Professional Betting Dashboard",
    description: "A modern betting dashboard for football matches",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "BetDash - Professional Betting Dashboard",
    description: "A modern betting dashboard for football matches",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <BettingProvider>
          <Header />
          <main>{children}</main>
          <BettingSlip />
        </BettingProvider>
      </body>
    </html>
  );
}
