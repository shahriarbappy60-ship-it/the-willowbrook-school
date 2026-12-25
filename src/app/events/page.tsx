import type { Metadata } from "next";
import { PublicShell } from "@/components/editorial/PublicShell";
import { PageHero } from "@/components/editorial/PageHero";
import { EventsCalendarClient } from "@/components/editorial/EventsCalendarClient";

export const metadata: Metadata = {
  title: "Events Calendar",
  description:
    "Open mornings, bilingual storytelling evenings, exhibitions, and seasonal gatherings at The Willowbrook School.",
};

export default function EventsPage() {
  return (
    <PublicShell>
      <PageHero
        size="compact"
        eyebrow="Calendar · 2027"
        title="Gatherings across the term."
        description="Filter by category or export any event directly to your personal calendar (.ics)."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Events" }]}
      />
      <EventsCalendarClient />
    </PublicShell>
  );
}
