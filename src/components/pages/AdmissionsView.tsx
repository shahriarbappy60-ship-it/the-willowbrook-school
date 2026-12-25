"use client";

import { ArrowRight, Check } from "lucide-react";
import { PublicShell } from "@/components/editorial/PublicShell";
import { PageHero } from "@/components/editorial/PageHero";
import {
  ButtonLink,
  Container,
  Eyebrow,
  HairlineRule,
  SectionHeader,
} from "@/components/ui";
import { useLocalizedData, usePageCopy } from "@/lib/i18n/useLocalizedData";

export function AdmissionsView() {
  const copy = usePageCopy();
  const { classes } = useLocalizedData();
  const c = copy.admissions;

  return (
    <PublicShell>
      <PageHero
        tone="sage"
        eyebrow={c.eyebrow}
        title={c.title}
        description={c.description}
        breadcrumbs={[
          { label: copy.breadcrumbs.home, href: "/" },
          { label: copy.breadcrumbs.admissions },
        ]}
        action={
          <ButtonLink href="/admissions/apply" variant="primary" size="md">
            {c.startBtn} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        }
      />

      <section className="border-b border-rule py-20 lg:py-28">
        <Container>
          <SectionHeader
            eyebrow={c.processEyebrow}
            title={c.processTitle}
            className="mb-12"
          />
          <div className="grid border-t border-l border-rule md:grid-cols-5">
            {c.steps.map((s) => (
              <div key={s.step} className="border-r border-b border-rule bg-ivory-warm p-6">
                <span className="type-eyebrow tabular-nums text-terracotta-text">
                  {c.stepWord} {s.step}
                </span>
                <h3 className="font-display mt-3 text-xl text-forest">{s.title}</h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink-muted">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-rule bg-ivory-muted/50 py-20 lg:py-24">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow tone="accent" className="mb-4">
                {c.docsEyebrow}
              </Eyebrow>
              <h2 className="type-h2 text-forest">{c.docsTitle}</h2>
              <ul className="mt-7 space-y-3.5">
                {c.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-3 text-[14.5px] text-ink-muted">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-terracotta-text" aria-hidden="true" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ButtonLink href="/admissions/apply" variant="primary">
                  {c.openWizardBtn}
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Eyebrow tone="accent" className="mb-4">
                {c.tuitionEyebrow}
              </Eyebrow>
              <div className="divide-y divide-rule border-t border-b border-rule bg-ivory-warm">
                {classes.map((cls) => (
                  <div
                    key={cls.slug}
                    className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 text-sm"
                  >
                    <div>
                      <span className="font-display text-lg text-forest">{cls.title}</span>
                      <span className="ml-2.5 text-xs text-ink-subtle">{cls.ageRange}</span>
                    </div>
                    <span className="tabular-nums font-medium text-forest">
                      {cls.tuitionAnnualDemo}
                    </span>
                  </div>
                ))}
              </div>
              <HairlineRule className="my-5" />
              <p className="text-xs leading-relaxed text-ink-subtle">
                {c.tuitionNote}
              </p>
            </div>
          </div>
        </Container>
      </section>
    </PublicShell>
  );
}
