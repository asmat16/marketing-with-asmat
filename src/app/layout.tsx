import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CalendlyHints } from "@/components/CalendlyHints";
import { ContactPopup } from "@/components/ContactPopup";
import { PageMotion } from "@/components/PageMotion";
import { ScrollOnNavigate } from "@/components/ScrollOnNavigate";
import { siteConfig } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default:
      "Performance Marketer for DTC Brands and Lead Gen | Marketing with Asmat",
    template: "%s | Marketing with Asmat",
  },
  description: siteConfig.description,
  authors: [{ name: "Asmat", url: siteConfig.url }],
  creator: "Asmat",
  publisher: siteConfig.name,
  verification: {
    google: "p4VxNtNaFvUW1gI3_FAVE3qG6aw5HRObvAV1Y2O2XHo",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "More sales and booked calls from the ads you already run.",
    description: siteConfig.description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "More sales and booked calls from the ads you already run.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "More sales and booked calls from the ads you already run.",
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-US" className={`${inter.variable} h-full`}>
      <body className="min-h-full antialiased">
        <CalendlyHints />
        <ScrollOnNavigate />
        <PageMotion />
        {children}
        <ContactPopup />
      </body>
    </html>
  );
}
