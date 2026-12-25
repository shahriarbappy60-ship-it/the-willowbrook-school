import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { PublicShell } from "@/components/editorial/PublicShell";
import { PageHero } from "@/components/editorial/PageHero";
import { ButtonLink, Container, Eyebrow, HairlineRule } from "@/components/ui";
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
  const idx = CLASS_PROGRAMS.findIndex((c) => c.slug === slug);
  if (idx === -1) notFound();

  const program = CLASS_PROGRAMS[idx];
  const prev = idx > 0 ? CLASS_PROGRAMS[idx - 1] : null;
  const next = idx < CLASS_PROGRAMS.length - 1 ? CLASS_PROGRAMS[idx + 1] : null;

  return (
    <PublicShell>
      <PageHero
        eyebrow={`${program.stage} · ${program.ageRange}`}
        title={program.title}
        description={program.summary}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Academics", href: "/academics" },
          { label: program.title },
        ]}
        action={
          <ButtonLink href="/admissions/apply" variant="primary" size="sm">
            Apply for {program.title}
          </ButtonLink>
        }
      />

      <section className="border-b border-rule py-16 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full bg-ivory-muted">
                <Image
                  src={program.image}
                  alt={program.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-rule pt-6">
                <div>
                  <dt className="type-eyebrow text-ink-subtle">Sections</dt>
                  <dd className="mt-1.5 text-sm text-forest">
                    {program.sections.join(" · ")}
                  </dd>
                </div>
                <div>
                  <dt className="type-eyebrow text-ink-subtle">Class Cap</dt>
                  <dd className="mt-1.5 text-sm tabular-nums text-forest">
                    {program.classSize} learners / section
                  </dd>
                </div>
                <div>
                  <dt className="type-eyebrow text-ink-subtle">Lead Educator</dt>
                  <dd className="mt-1.5 text-sm text-forest">
                    {program.homeroomLead}
                  </dd>
                </div>
                <div>
                  <dt className="type-eyebrow text-ink-subtle">Tuition (Demo)</dt>
                  <dd className="mt-1.5 text-sm tabular-nums text-forest">
                    {program.tuitionAnnualDemo}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="space-y-10 lg:col-span-6 lg:pl-8">
              <div>
                <Eyebrow tone="accent" className="mb-4">
                  Program Overview
                </Eyebrow>
                <p className="type-lead text-forest">{program.editorialIntro}</p>
              </div>

              <div>
                <Eyebrow className="mb-4">Core Areas of Study</Eyebrow>
                <div className="divide-y divide-rule border-t border-b border-rule">
                  {program.subjects.map((sub) => (
                    <div key={sub.name} className="py-4">
                      <h3 className="font-display text-xl text-forest">
                        {sub.name}
                      </h3>
                      <p className="mt-1 text-sm text-ink-muted">{sub.focus}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Eyebrow className="mb-4">By Year&apos;s End, Learners</Eyebrow>
                <ul className="space-y-3">
                  {program.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-3 text-[14.5px] text-ink-muted">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-terracotta-text" aria-hidden="true" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-rule bg-ivory-muted/60 py-16 lg:py-24">
        <Container>
          <Eyebrow tone="accent" className="mb-6">
            A Typical Day in {program.title}
          </Eyebrow>
          <div className="divide-y divide-rule border-t border-b border-rule bg-ivory-warm">
            {program.dailyRhythm.map((slot) => (
              <div
                key={slot.time}
                className="grid gap-3 px-6 py-5 sm:grid-cols-12 sm:items-center"
              >
                <span className="type-eyebrow tabular-nums text-terracotta-text sm:col-span-2">
                  {slot.time}
                </span>
                <p className="text-[15px] text-forest sm:col-span-10">
                  {slot.activity}
                </p>
              </div>
            ))}
          </div>

          <HairlineRule className="my-12" />

          <div className="flex flex-wrap items-center justify-between gap-4">
            {prev ? (
              <Link
                href={`/academics/${prev.slug}`}
                className="editorial-link text-forest"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {prev.title}
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link
                href={`/academics/${next.slug}`}
                className="editorial-link text-forest"
              >
                Next: {next.title}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </Container>
      </section>
    </PublicShell>
  );
}
