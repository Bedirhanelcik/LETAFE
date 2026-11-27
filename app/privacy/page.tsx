import type { Metadata } from "next";
import PrivacyContent from "@/components/privacy/PrivacyContent";

// Server-rendered metadata uses the default language (English); the visible page and the
// document title follow the visitor's selected language on the client.
// Operator (data controller) details live in `lib/operator.ts`.
export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "How LETAFÉ processes the photo you upload for cosmetic skin analysis.",
  openGraph: {
    type: "website",
    siteName: "LETAFÉ",
    title: "Privacy Notice — LETAFÉ",
    description: "How LETAFÉ processes the photo you upload for cosmetic skin analysis.",
  },
  twitter: {
    card: "summary",
    title: "Privacy Notice — LETAFÉ",
    description: "How LETAFÉ processes the photo you upload for cosmetic skin analysis.",
  },
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
