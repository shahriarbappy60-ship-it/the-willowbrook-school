import type { Metadata } from "next";
import { PublicShell } from "@/components/editorial/PublicShell";
import { PageHero } from "@/components/editorial/PageHero";
import { AdmissionStatusLookup } from "@/components/editorial/AdmissionStatusLookup";

export const metadata: Metadata = {
  title: "Application Status",
  description:
    "Check the status of an admission application using your reference code and guardian email.",
};

export default function AdmissionStatusPage() {
  return (
    <PublicShell>
      <PageHero
        size="compact"
        eyebrow="Admissions Lookup"
        title="Check Application Status"
        description="Enter your application reference and guardian email to view current review progress."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Admissions", href: "/admissions" },
          { label: "Status" },
        ]}
      />
      <AdmissionStatusLookup />
    </PublicShell>
  );
}
