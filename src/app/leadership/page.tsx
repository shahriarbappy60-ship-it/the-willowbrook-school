import type { Metadata } from "next";
import { LeadershipView } from "@/components/pages/LeadershipView";

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "Principal's message and senior leadership team guiding The Willowbrook School.",
};

export default function LeadershipPage() {
  return <LeadershipView />;
}
