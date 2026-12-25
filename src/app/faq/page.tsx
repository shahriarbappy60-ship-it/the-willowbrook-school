import type { Metadata } from "next";
import { FaqView } from "@/components/pages/PublicPageViews";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about admissions, bilingual curriculum, and campus hours.",
};

export default function FaqPage() {
  return <FaqView />;
}
