import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PublicShell } from "@/components/editorial/PublicShell";
import { PageHero } from "@/components/editorial/PageHero";
import { Container, Eyebrow } from "@/components/ui";
import { CLASS_PROGRAMS } from "@/data/school";

export const metadata: Metadata = {
  title: "Academics",
  description:
    "Explore Early Years through Grade 5 academic programs at The Willowbrook School.",
};

const STAGES = ["Early Years", "Lower Primary", "Upper Primary"] as const;

export default function AcademicsPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="Academics"
        title="Early Years through Grade 5."
        description="A coherent progression uniting joyful reading, deep mathematical reasoning, Bengali literary heritage, and living science."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Academics" }]}
      />

      {STAGES.map((stage) => {
        const items = CLASS_PROGRAMS.filter((c) => c.stage === stage);
        return (
          <section
            key={stage}
            className="border-b border-rule py-16 odd:bg-ivory even:bg-ivory-muted/50 lg:py-24"
          >
            <Container>
              <Eyebrow tone="accent" className="mb-8">
                {stage}
              </Eyebrow>
              <div className="divide-y divide-rule border-t border-b border-rule">
                {items.map((program) => (
                  <Link
                    key={program.slug}
                    href={`/academics/${program.slug}`}
                    className="group grid gap-8 py-9 transition-colors hover:bg-ivory-warm/70 md:grid-cols-12 md:items-center"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-ivory-muted md:col-span-3">
                      <Image
                        src={program.image}
                        alt={program.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="md:col-span-7">
                      <p className="type-eyebrow text-ink-subtle">
                        {program.ageRange} · Max {program.classSize} ·{" "}
                        {program.homeroomLead}
                      </p>
                      <h2 className="font-display mt-2 text-3xl text-forest transition-colors group-hover:text-terracotta-text">
                        {program.title}
                      </h2>
                      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-muted">
                        {program.summary}
                      </p>
                    </div>
                    <div className="flex items-center justify-start md:col-span-2 md:justify-end">
                      <span className="inline-flex h-11 w-11 items-center justify-center border border-rule-strong text-forest transition-colors group-hover:border-forest group-hover:bg-forest group-hover:text-ivory">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </Container>
          </section>
        );
      })}
    </PublicShell>
  );
}
