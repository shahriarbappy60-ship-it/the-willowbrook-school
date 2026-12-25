import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClassDetailView } from "@/components/pages/ClassDetailView";
import { CLASS_PROGRAMS } from "@/data/school";

export function generateStaticParams() {
  return CLASS_PROGRAMS.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = CLASS_PROGRAMS.find((c) => c.slug === slug);
  if (!program) return { title: "Program Not Found" };
  return {
    title: `${program.title} (${program.ageRange})`,
    description: program.summary,
  };
}

export default async function ClassDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!CLASS_PROGRAMS.some((c) => c.slug === slug)) notFound();
  return <ClassDetailView slug={slug} />;
}
