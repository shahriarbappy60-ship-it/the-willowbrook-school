import type { Metadata } from "next";
import { PrivacyView } from "@/components/pages/PublicPageViews";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Sample privacy policy outlining data-protection principles for The Willowbrook School platform.",
};

export default function PrivacyPage() {
  return <PrivacyView />;
}
