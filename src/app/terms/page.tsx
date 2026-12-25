import type { Metadata } from "next";
import { TermsView } from "@/components/pages/PublicPageViews";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Sample terms and conditions for The Willowbrook School platform.",
};

export default function TermsPage() {
  return <TermsView />;
}
