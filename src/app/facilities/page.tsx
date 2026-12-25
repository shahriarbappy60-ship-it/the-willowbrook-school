import type { Metadata } from "next";
import { FacilitiesView } from "@/components/pages/CampusViews";

export const metadata: Metadata = {
  title: "Facilities",
  description:
    "Explore the courtyard, Oak Reading Room, West Art Atelier, botanical teaching gardens, and seminar classrooms.",
};

export default function FacilitiesPage() {
  return <FacilitiesView />;
}
