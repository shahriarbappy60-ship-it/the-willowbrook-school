import type { Metadata } from "next";
import { AcademicsView } from "@/components/pages/AcademicsView";

export const metadata: Metadata = {
  title: "Academics",
  description:
    "Explore Early Years through Grade 5 academic programs at The Willowbrook School.",
};

export default function AcademicsPage() {
  return <AcademicsView />;
}
