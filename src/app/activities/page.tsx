import type { Metadata } from "next";
import { ActivitiesView } from "@/components/pages/PublicPageViews";

export const metadata: Metadata = {
  title: "Student Activities",
  description:
    "Choir, botanical sketching, ceramics, theatre, naturalists club, and courtyard athletics.",
};

export default function ActivitiesPage() {
  return <ActivitiesView />;
}
