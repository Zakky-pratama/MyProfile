import type { Metadata, Viewport } from "next";
import {
  Instrument_Sans,
  Plus_Jakarta_Sans,
  Source_Code_Pro,
} from "next/font/google";
import type { ReactNode } from "react";
import { LanguageProvider } from "@/context/LanguageContext";
import { en } from "@/data/i18n/en";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-body",
  display: "swap",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: en.meta.title,
  description: en.meta.description,
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    siteName: en.meta.siteName,
    title: en.meta.title,
    description: en.meta.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#E4EEEA",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-US"
      className={`${plusJakartaSans.variable} ${instrumentSans.variable} ${sourceCodePro.variable}`}
    >
      <body className="min-h-screen bg-mint-canvas font-body text-body-md text-forest-ink antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
