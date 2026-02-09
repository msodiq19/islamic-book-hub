import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
    default: "Islamic Book Hub - Your Digital Islamic Library",
    template: "%s | Islamic Book Hub",
  },
  description:
    "Discover and access 128 authentic Islamic books across 20+ categories. Search, browse, and organize your Islamic knowledge with our modern, beautifully designed digital library.",
  keywords: [
    "Islamic books",
    "Islamic library",
    "Quran studies",
    "Hadith",
    "Fiqh",
    "Aqeedah",
    "Seerah",
    "Islamic knowledge",
    "digital library",
  ],
  authors: [{ name: "Islamic Book Hub" }],
  manifest: "/manifest.json",
  themeColor: "#059669",
  viewport: "width=device-width, initial-scale=1, maximum-scale=5",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://islamic-book-hub.vercel.app",
    title: "Islamic Book Hub - Your Digital Islamic Library",
    description:
      "Discover and access 128 authentic Islamic books across 20+ categories.",
    siteName: "Islamic Book Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Islamic Book Hub - Your Digital Islamic Library",
    description:
      "Discover and access 128 authentic Islamic books across 20+ categories.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
