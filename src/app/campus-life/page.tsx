import type { Metadata } from "next";
import { CampusLifeView } from "@/components/pages/CampusViews";

export const metadata: Metadata = {
  title: "Campus Life",
  description:
    "Daily rhythm, pastoral care, wholesome dining, and community traditions at The Willowbrook School.",
};

export default function CampusLifePage() {
  return <CampusLifeView />;
}
