import type { Metadata } from "next";
import { PhilosophyView } from "@/components/pages/PhilosophyView";

export const metadata: Metadata = {
  title: "Our Philosophy",
  description:
    "How inquiry-led learning, bilingual dignity, and calm environments shape childhood at The Willowbrook School.",
};

export default function PhilosophyPage() {
  return <PhilosophyView />;
}
