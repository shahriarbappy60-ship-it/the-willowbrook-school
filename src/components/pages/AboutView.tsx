"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PublicShell } from "@/components/editorial/PublicShell";
import { PageHero } from "@/components/editorial/PageHero";
import {
  ButtonLink,
  Container,
  Eyebrow,
  HairlineRule,
  SectionHeader,
} from "@/components/ui";
import { usePageCopy } from "@/lib/i18n/useLocalizedData";

export function AboutView() {
  const copy = usePageCopy();
  const c = copy.about;

  return (
    <PublicShell>
      <PageHero
        eyebrow={c.eyebrow}
        title={
          <>
            {c.titleStart}
            <em className="italic font-light text-terracotta-text">{c.titleEm}</em>
            {c.titleEnd}
          </>
        }
        description={c.description}
        breadcrumbs={[
          { label: copy.breadcrumbs.home, href: "/" },
          { label: copy.breadcrumbs.about },
        ]}
      />

      <section className="border-b border-rule py-20 lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="relative aspect-[16/11] bg-ivory-muted lg:col-span-7">
              <Image
                src="/images/colonnade-bench.jpg"
                alt="Shaded arched limewash colonnade with terracotta potted ferns and wooden bench"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-6 lg:col-span-5 lg:pl-6">
              <Eyebrow tone="accent">{c.storyEyebrow}</Eyebrow>
              <h2 className="type-h2 text-forest">{c.storyTitle}</h2>
              <p className="type-body text-ink-muted">{c.storyP1}</p>
              <p className="type-body text-ink-muted">{c.storyP2}</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-rule bg-sage-soft py-20 lg:py-24">
        <Container>
          <div className="grid gap-12 md:grid-cols-2">
            <div className="border-t border-forest/25 pt-6">
              <Eyebrow>{c.missionLabel}</Eyebrow>
              <p className="font-display mt-4 text-3xl leading-[1.2] text-forest">
                {c.missionText}
              </p>
            </div>
            <div className="border-t border-forest/25 pt-6">
              <Eyebrow>{c.visionLabel}</Eyebrow>
              <p className="font-display mt-4 text-3xl leading-[1.2] text-forest">
                {c.visionText}
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-rule py-20 lg:py-28">
        <Container>
          <SectionHeader
            eyebrow={c.chronicleEyebrow}
            title={c.chronicleTitle}
            className="mb-12"
          />
          <div className="divide-y divide-rule border-t border-b border-rule">
            {c.milestones.map((m) => (
              <div
                key={m.year}
                className="grid gap-4 py-7 md:grid-cols-12 md:items-baseline"
              >
                <span className="font-display text-3xl tabular-nums text-terracotta-text md:col-span-2">
                  {m.year}
                </span>
                <h3 className="font-display text-2xl text-forest md:col-span-4">
                  {m.title}
                </h3>
                <p className="type-body text-ink-muted md:col-span-6">{m.desc}</p>
              </div>
            ))}
          </div>
          <HairlineRule className="my-12" />
          <div className="flex flex-wrap items-center justify-between gap-6">
            <p className="type-body text-ink-muted">{c.ctaHint}</p>
            <div className="flex flex-wrap gap-3.5">
              <ButtonLink href="/philosophy" variant="primary">
                {c.ctaPhilosophy} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/leadership" variant="secondary">
                {c.ctaLeadership}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </PublicShell>
  );
}
