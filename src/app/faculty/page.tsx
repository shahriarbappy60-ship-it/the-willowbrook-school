import type { Metadata } from "next";
import { PublicShell } from "@/components/editorial/PublicShell";
import { PageHero } from "@/components/editorial/PageHero";
import { FacultyDirectory } from "@/components/editorial/FacultyDirectory";

export const metadata: Metadata = {
  title: "Faculty & Teachers",
  description:
    "Explore educators, studio leads, and pastoral guides at The Willowbrook School (fictional profiles).",
};

export default function FacultyPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="Faculty & Teachers"
        title="Educators who love their craft."
        description="Filter by department or search to meet our fictional academic, Early Years, arts, and wellbeing team."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Faculty" },
        ]}
      />
      <FacultyDirectory />
    </PublicShell>
  );
}
