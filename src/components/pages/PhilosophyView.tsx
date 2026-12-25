"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PublicShell } from "@/components/editorial/PublicShell";
import { PageHero } from "@/components/editorial/PageHero";
import { ButtonLink, Container, Eyebrow, SectionHeader } from "@/components/ui";
import { useLocalizedData, usePageCopy } from "@/lib/i18n/useLocalizedData";

export function PhilosophyView() {
  const copy = usePageCopy();
  const { pillars } = useLocalizedData();
  const c = copy.philosophy;

  return (
    <PublicShell>
      <PageHero
        tone="sage"
        eyebrow={c.eyebrow}
        title={
          <>
            {c.titleStart}
            <em className="italic font-light">{c.titleEm}</em>
            {c.titleEnd}
          </>
        }
        description={c.description}
        breadcrumbs={[
          { label: copy.breadcrumbs.home, href: "/" },
          { label: copy.breadcrumbs.about, href: "/about" },
          { label: copy.breadcrumbs.philosophy },
        ]}
      />

      <section className="border-b border-rule py-20 lg:py-28">
        <Container>
          <div className="space-y-0 divide-y divide-rule border-t border-b border-rule">
            {pillars.map((pillar) => (
              <div
                key={pillar.numeral}
                className="grid gap-6 py-12 lg:grid-cols-12 lg:items-start"
              >
                <div className="lg:col-span-2">
                  <span className="font-display text-4xl tabular-nums text-terracotta-text">
                    {pillar.numeral}
                  </span>
                </div>
                <div className="lg:col-span-4">
                  <h2 className="type-h2 text-forest">{pillar.title}</h2>
                </div>
                <div className="lg:col-span-6">
                  <p className="type-lead text-ink-muted">{pillar.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-rule bg-ivory-muted/60 py-20 lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="space-y-6 lg:col-span-6">
              <Eyebrow tone="accent">{c.envEyebrow}</Eyebrow>
              <h2 className="type-display text-forest">{c.envTitle}</h2>
              <p className="type-body text-ink-muted">{c.envBody}</p>
              <ButtonLink href="/academics" variant="primary">
                {c.envBtn} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
            <div className="relative aspect-[4/3] bg-ivory-muted lg:col-span-6">
              <Image
                src="/images/library-atelier.jpg"
                alt="Sunlit oak library with two young students reading together"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-24">
        <Container>
          <SectionHeader
            eyebrow={c.assessEyebrow}
            title={c.assessTitle}
            description={c.assessDesc}
            align="stack"
            action={
              <ButtonLink href="/admissions" variant="secondary">
                {c.assessBtn}
              </ButtonLink>
            }
          />
        </Container>
      </section>
    </PublicShell>
  );
}
