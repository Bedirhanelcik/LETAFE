import type { Metadata } from "next";
import AboutContent from "@/components/about/AboutContent";

const DESCRIPTION =
  "LETAFÉ is an AI-powered cosmetic skin analysis platform. Learn how the analysis works and what your results can tell you.";

export const metadata: Metadata = {
  title: "About",
  description: DESCRIPTION,
  openGraph: { type: "website", siteName: "LETAFÉ", title: "About — LETAFÉ", description: DESCRIPTION },
  twitter: { card: "summary", title: "About — LETAFÉ", description: DESCRIPTION },
};

export default function AboutPage() {
  return <AboutContent />;
}
