import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import Intro from "@/components/Intro";
import Providers from "@/components/Providers";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import SkipLink from "@/components/SkipLink";
import { LOCALE_BOOT_SCRIPT } from "@/lib/i18n/config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
});

const DESCRIPTION =
  "LETAFÉ is a premium AI skin analysis platform. Discover your skin's condition — texture, pores, redness, hydration and more — from a single photo.";

export const metadata: Metadata = {
  title: {
    default: "LETAFÉ — Your Skin, Understood.",
    template: "%s — LETAFÉ",
  },
  description: DESCRIPTION,
  applicationName: "LETAFÉ",
  keywords: ["AI skin analysis", "skin analysis", "skincare", "skin score", "skin age", "LETAFÉ"],
  openGraph: {
    type: "website",
    siteName: "LETAFÉ",
    title: "LETAFÉ — Your Skin, Understood.",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary",
    title: "LETAFÉ — Your Skin, Understood.",
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f7f4",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script dangerouslySetInnerHTML={{ __html: LOCALE_BOOT_SCRIPT }} />
        <Intro />
        <Providers>
          <SkipLink />
          <SiteHeader />
          <div id="content" className="relative z-10 flex flex-1 flex-col">
            {children}
          </div>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
