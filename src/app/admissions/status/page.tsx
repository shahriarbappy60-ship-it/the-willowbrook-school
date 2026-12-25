import type { Metadata } from "next";
import { AdmissionStatusView } from "@/components/pages/PublicPageViews";

export const metadata: Metadata = {
  title: "Application Status",
  description:
    "Check the status of an admission application using your reference code and guardian email.",
};

export default function AdmissionStatusPage() {
  return <AdmissionStatusView />;
}
