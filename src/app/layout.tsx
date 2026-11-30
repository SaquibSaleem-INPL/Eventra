import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { JetBrains_Mono, Poppins } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site-data";
import { StructuredData } from "@/components/seo/StructuredData";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { DemoModalProvider } from "@/components/providers/DemoModalProvider";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#081347",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.fullTitle} | Banquet Hall & Marquee Software`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "Eventra is the all-in-one Banquet Management System trusted by 40+ premier banquet halls and marquees. Automate hall bookings, per-head catering menus, advance billing, and event analytics.",
  keywords: [
    "Eventra",
    "Eventra Banquet Management System",
    "Banquet Management System",
    "Banquet Hall Software",
    "Marquee Booking Software",
    "Wedding Venue Management System",
    "Catering & Billing Software",
  ],
  authors: [{ name: SITE_CONFIG.fullTitle }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  category: "Business Software",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE_CONFIG.fullTitle,
    title: `${SITE_CONFIG.fullTitle} — Smart Bookings, Catering & Billing`,
    description:
      "Trusted by 40+ premier banquets and marquees. Eliminate double-bookings and automate per-head catering invoices.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.fullTitle}`,
    description:
      "Manage multi-hall schedules, catering menus, advance installments, and profit analytics in one platform.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink font-sans">
        <StructuredData />
        <MotionProvider>
          <DemoModalProvider>{children}</DemoModalProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
