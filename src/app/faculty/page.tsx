import type { Metadata } from "next";
import { PublicShell } from "@/components/editorial/PublicShell";
import { FacultyDirectory } from "@/components/editorial/FacultyDirectory";

export const metadata: Metadata = {
  title: "Faculty & Teachers",
  description:
    "Explore educators, studio leads, and pastoral guides at The Willowbrook School.",
};

export default function FacultyPage() {
  return (
    <PublicShell>
      <FacultyDirectory />
    </PublicShell>
  );
}
