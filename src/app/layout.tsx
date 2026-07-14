import type { Metadata, Viewport } from "next";
import {
  Geist,
  Playfair_Display,
  Cormorant_Garamond,
  Great_Vibes,
} from "next/font/google";
import { siteConfig } from "@/config";
import "./globals.css";

/* Body text */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

/* Large display headings (hero name, section titles) */
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

/* Elegant serif for the poem and accents */
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

/* Calligraphic script for celebratory accents */
const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: `Celebrating ${siteConfig.celebrantName}`,
  description: `A birthday celebration for ${siteConfig.celebrantName}, from ${siteConfig.brandName} — with love.`,
  openGraph: {
    title: `Celebrating ${siteConfig.celebrantName} 🎂`,
    description: `Join us in celebrating ${siteConfig.celebrantShortName}'s birthday.`,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#faf6ef",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${playfair.variable} ${cormorant.variable} ${greatVibes.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
