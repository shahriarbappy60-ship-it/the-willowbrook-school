import type { Metadata } from "next";
import { PublicShell } from "@/components/editorial/PublicShell";
import { PageHero } from "@/components/editorial/PageHero";
import { GalleryClient } from "@/components/editorial/GalleryClient";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Editorial photographs of The Willowbrook School courtyard, Oak Reading Room, and botanical studios.",
};

export default function GalleryPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="Gallery"
        title="Light, timber, and quiet afternoons."
        description="Select any plate to inspect it closely. Generated editorial photography represents the fictional Willowbrook aesthetic."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
      />
      <GalleryClient />
    </PublicShell>
  );
}
