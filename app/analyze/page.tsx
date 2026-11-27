import type { Metadata } from "next";
import SkinApp from "@/components/SkinApp";

const DESCRIPTION =
  "Upload a clear, front-facing photo and receive a structured AI analysis of your skin: overall score, skin age, and eight concerns with visual skin maps.";

export const metadata: Metadata = {
  title: "Analyze Your Skin",
  description: DESCRIPTION,
  openGraph: { type: "website", siteName: "LETAFÉ", title: "Analyze Your Skin — LETAFÉ", description: DESCRIPTION },
  twitter: { card: "summary", title: "Analyze Your Skin — LETAFÉ", description: DESCRIPTION },
};

export default function AnalyzePage() {
  return <SkinApp />;
}
