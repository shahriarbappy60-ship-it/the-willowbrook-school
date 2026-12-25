import type { Metadata } from "next";
import { PublicShell } from "@/components/editorial/PublicShell";
import { PageHero } from "@/components/editorial/PageHero";
import { AdmissionWizard } from "@/components/editorial/AdmissionWizard";
import { SCHOOL } from "@/data/school";

export const metadata: Metadata = {
  title: "Admission Application",
  description: `Multi-step admission application for The Willowbrook School (${SCHOOL.activeSession}). Fictional demo workflow.`,
};

export default function AdmissionApplyPage() {
  return (
    <PublicShell>
      <PageHero
        size="compact"
        eyebrow={`Apply · ${SCHOOL.activeSession}`}
        title="Admission Application"
        description="Complete each step calmly. Every application is carefully reviewed by our Admissions office before any decision."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Admissions", href: "/admissions" },
          { label: "Apply" },
        ]}
      />
      <AdmissionWizard />
    </PublicShell>
  );
}
