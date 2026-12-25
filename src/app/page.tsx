import type { Metadata } from "next";
import { HomeExperience } from "@/components/editorial/HomeExperience";

export const metadata: Metadata = {
  title: "The Willowbrook School — A place to grow, wonder and become.",
  description:
    "An independent, inquiry-led primary school (Early Years through Grade 5) uniting bilingual English & Bengali dignity with calm architectural learning environments. Fictional portfolio demo.",
};

export default function HomePage() {
  return <HomeExperience />;
}
