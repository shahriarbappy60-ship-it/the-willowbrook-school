import type { Metadata } from "next";
import { PublicShell } from "@/components/editorial/PublicShell";
import { PageHero } from "@/components/editorial/PageHero";
import { NewsIndex } from "@/components/editorial/NewsIndex";

export const metadata: Metadata = {
  title: "News & Announcements",
  description:
    "Editorial dispatches, curriculum reflections, and community announcements from The Willowbrook School.",
};

export default function NewsPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="Journal & News"
        title="Notes from the courtyard."
        description="Essays, exhibition logs, and announcements written by our fictional educators and admissions team."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "News" }]}
      />
      <NewsIndex />
    </PublicShell>
  );
}
