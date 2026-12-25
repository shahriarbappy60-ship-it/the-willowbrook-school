import type { Metadata } from "next";
import { GalleryView } from "@/components/pages/PublicPageViews";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Editorial photographs of The Willowbrook School courtyard, Oak Reading Room, and botanical studios.",
};

export default function GalleryPage() {
  return <GalleryView />;
}
