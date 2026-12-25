import type { Metadata } from "next";
import { EventsView } from "@/components/pages/PublicPageViews";

export const metadata: Metadata = {
  title: "Events Calendar",
  description:
    "Open mornings, bilingual storytelling evenings, exhibitions, and seasonal gatherings at The Willowbrook School.",
};

export default function EventsPage() {
  return <EventsView />;
}
