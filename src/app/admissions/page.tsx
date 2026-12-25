import type { Metadata } from "next";
import { AdmissionsView } from "@/components/pages/AdmissionsView";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Admission timeline, entry requirements, documents, and morning courtyard visits for The Willowbrook School.",
};

export default function AdmissionsPage() {
  return <AdmissionsView />;
}
