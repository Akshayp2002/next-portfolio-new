// app/layout.tsx

import type { Metadata } from "next";
import "./globals.css";
import HomeNav from "@/components/HomeNav";
import AmbientBackground from "@/components/AmbientBackground";
import FestiveDecor from "@/components/FestiveDecor";
import ThemeProvider from "./theme-provider";
import PageTransition from "./page-transition";
import DelayedFooter from "@/delayed-footer";
import { Inter, Young_Serif, Junge } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const youngSerif = Young_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-young-serif",
  display: "swap",
});

const junge = Junge({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-junge",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Akshay | Software Developer",
  description:
    "Software Developer from Kerala crafting fast, intuitive digital products and open-source tools.",
  openGraph: {
    title: "Akshay | Software Developer",
    description:
      "Software Developer from Kerala crafting fast, intuitive digital products and open-source tools.",
    url: "https://devakshay.app",
    siteName: "Akshay Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Akshay | Software Developer",
    description:
      "Software Developer from Kerala crafting fast, intuitive digital products and open-source tools.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className={`${inter.variable} ${youngSerif.variable} ${junge.variable} antialiased px-6 hide-scrollbar`}>
        <ThemeProvider>
          <AmbientBackground />
          <FestiveDecor />
          <HomeNav />
          <PageTransition>{children}</PageTransition>
          <DelayedFooter />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
