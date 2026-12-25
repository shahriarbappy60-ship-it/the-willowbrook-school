import type { Metadata } from "next";
import { AdmissionApplyView } from "@/components/pages/PublicPageViews";
import { SCHOOL } from "@/data/school";

export const metadata: Metadata = {
  title: "Admission Application",
  description: `Multi-step admission application for The Willowbrook School (${SCHOOL.activeSession}).`,
};

export default function AdmissionApplyPage() {
  return <AdmissionApplyView />;
}
