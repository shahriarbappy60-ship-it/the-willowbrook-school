import type { Metadata } from "next";
import { NewsView } from "@/components/pages/PublicPageViews";

export const metadata: Metadata = {
  title: "News & Announcements",
  description:
    "Editorial dispatches, curriculum reflections, and community announcements from The Willowbrook School.",
};

export default function NewsPage() {
  return <NewsView />;
}
