import type { Metadata } from "next";
import { AboutView } from "@/components/pages/AboutView";

export const metadata: Metadata = {
  title: "About the School",
  description:
    "History, mission, vision, and quiet architectural heritage of The Willowbrook School.",
};

export default function AboutPage() {
  return <AboutView />;
}
