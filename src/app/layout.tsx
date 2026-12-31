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

// Written out here because the script runs before any other code. Keep in step with TALL and FLY in studio/device.ts.
const motionGate = `if(!matchMedia("(prefers-reduced-motion: reduce)").matches){var d=document.documentElement;d.dataset.motion="on";if(matchMedia("(min-height: 541px)").matches)d.dataset.scenes=matchMedia("(hover: hover) and (pointer: fine) and (min-width: 900px)").matches?"fly":"stack";setTimeout(function(){if(!window.__studio){delete d.dataset.motion;delete d.dataset.scenes}},3000)}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default:
      "Performance Marketer for DTC Brands and Lead Gen | Marketing with Asmat",
    template: "%s | Marketing with Asmat",
  },
  description: siteConfig.description,
  authors: [{ name: "Asmat Ullah", url: siteConfig.url }],
  creator: "Asmat Ullah",
  publisher: siteConfig.name,
  verification: {
    google: "p4VxNtNaFvUW1gI3_FAVE3qG6aw5HRObvAV1Y2O2XHo",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Turn ad spend into paying customers with Asmat Ullah.",
    description: siteConfig.description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Turn ad spend into paying customers with Asmat Ullah.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Turn ad spend into paying customers with Asmat Ullah.",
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
    <html lang="en-US" className={`${inter.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-full antialiased">
        {/* Turn on the pinned scenes before first paint, and back off if the motion script never arrives. */}
        <script dangerouslySetInnerHTML={{ __html: motionGate }} />
        <CalendlyHints />
        <ScrollOnNavigate />
        <PageMotion />
        {children}
        <ContactPopup />
      </body>
    </html>
  );
}
