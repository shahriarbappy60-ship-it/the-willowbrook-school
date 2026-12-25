"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PublicShell } from "@/components/editorial/PublicShell";
import { PageHero } from "@/components/editorial/PageHero";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { useLocalizedData, usePageCopy } from "@/lib/i18n/useLocalizedData";

export function CampusLifeView() {
  const copy = usePageCopy();
  const c = copy.campusLife;

  return (
    <PublicShell>
      <PageHero
        tone="forest"
        eyebrow={c.eyebrow}
        title={c.title}
        description={c.description}
        breadcrumbs={[
          { label: copy.breadcrumbs.home, href: "/" },
          { label: copy.breadcrumbs.campusLife },
        ]}
      />

      <section className="border-b border-rule py-20 lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="relative aspect-[16/10] bg-ivory-muted lg:col-span-7">
              <Image
                src="/images/school-playground.jpg"
                alt="Shaded natural outdoor playground beneath mature trees"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-6 lg:col-span-5 lg:pl-6">
              <Eyebrow tone="accent">{c.cultureEyebrow}</Eyebrow>
              <h2 className="type-h2 text-forest">{c.cultureTitle}</h2>
              <p className="type-body text-ink-muted">{c.cultureBody}</p>
              <div className="flex flex-wrap gap-4 pt-2">
                <ButtonLink href="/facilities" variant="primary">
                  {c.facilitiesBtn} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/activities" variant="secondary">
                  {c.activitiesBtn}
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-24">
        <Container>
          <div className="grid border-t border-l border-rule md:grid-cols-2">
            {c.rhythm.map((item, i) => (
              <div key={item.heading} className="border-r border-b border-rule bg-ivory-warm p-8 lg:p-11">
                <span className="type-eyebrow tabular-nums text-terracotta-text">
                  0{i + 1}
                </span>
                <h3 className="font-display mt-3 text-2xl text-forest">
                  {item.heading}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </PublicShell>
  );
}

export function FacilitiesView() {
  const copy = usePageCopy();
  const { facilities } = useLocalizedData();
  const c = copy.facilities;

  return (
    <PublicShell>
      <PageHero
        eyebrow={c.eyebrow}
        title={c.title}
        description={c.description}
        breadcrumbs={[
          { label: copy.breadcrumbs.home, href: "/" },
          { label: copy.breadcrumbs.campusLife, href: "/campus-life" },
          { label: copy.breadcrumbs.facilities },
        ]}
      />

      <section className="py-16 lg:py-24">
        <Container>
          <div className="space-y-20">
            {facilities.map((facility, idx) => (
              <article
                key={facility.image}
                className="grid gap-10 border-t border-rule pt-12 lg:grid-cols-12 lg:items-center"
              >
                <div
                  className={`relative aspect-[16/10] bg-ivory-muted lg:col-span-7 ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={facility.image}
                    alt={facility.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
                <div
                  className={`space-y-4 lg:col-span-5 ${
                    idx % 2 === 1 ? "lg:order-1 lg:pr-8" : "lg:pl-8"
                  }`}
                >
                  <Eyebrow tone="accent">{facility.category}</Eyebrow>
                  <h2 className="type-h2 text-forest">{facility.title}</h2>
                  <p className="type-body text-ink-muted">{facility.description}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </PublicShell>
  );
}
