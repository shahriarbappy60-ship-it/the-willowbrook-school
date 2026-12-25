import type { Metadata } from "next";
import { PublicShell } from "@/components/editorial/PublicShell";
import { PageHero } from "@/components/editorial/PageHero";
import { FaqClient } from "@/components/editorial/FaqClient";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about admissions, bilingual curriculum, campus hours, and demo policies.",
};

export default function FaqPage() {
  return (
    <PublicShell>
      <PageHero
        size="compact"
        eyebrow="Frequently Asked Questions"
        title="Clear answers for families."
        description="Search or browse common enquiries across admissions, academics, and daily campus life."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
      />
      <FaqClient />
    </PublicShell>
  );
}
