"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { PublicShell } from "@/components/editorial/PublicShell";
import { PageHero } from "@/components/editorial/PageHero";
import { ButtonLink, Container, Eyebrow, HairlineRule } from "@/components/ui";
import { useLocalizedData, usePageCopy } from "@/lib/i18n/useLocalizedData";

function LeaderAvatar({
  src,
  alt,
  initials,
}: {
  src?: string;
  alt: string;
  initials: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        aria-hidden="true"
        className="mb-6 flex h-24 w-20 items-center justify-center border border-forest/20 bg-ivory font-display text-xl text-forest"
      >
        {initials}
      </div>
    );
  }

  return (
    <div className="relative mb-6 h-24 w-20 overflow-hidden bg-ivory-muted">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="80px"
        onError={() => setFailed(true)}
        className="object-cover object-top"
      />
    </div>
  );
}

export function LeadershipView() {
  const copy = usePageCopy();
  const { faculty } = useLocalizedData();
  const c = copy.leadership;
  const principal = faculty[0];
  const seniorTeam = faculty.slice(1, 4);

  return (
    <PublicShell>
      <PageHero
        eyebrow={c.eyebrow}
        title={c.title}
        description={c.description}
        breadcrumbs={[
          { label: copy.breadcrumbs.home, href: "/" },
          { label: copy.breadcrumbs.about, href: "/about" },
          { label: copy.breadcrumbs.leadership },
        ]}
      />

      <section className="border-b border-rule py-20 lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="relative aspect-[3/4] bg-ivory-muted lg:col-span-5">
              <Image
                src="/images/principal-portrait.jpg"
                alt={principal.name}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top"
              />
            </div>
            <div className="space-y-6 lg:col-span-7 lg:pl-8">
              <Eyebrow tone="accent">{c.letterEyebrow}</Eyebrow>
              <h2 className="type-display text-forest">{principal.name}</h2>
              <p className="text-sm font-medium text-ink-muted">
                {principal.role} · {principal.credentials}
              </p>
              <HairlineRule />
              <div className="type-body max-w-2xl space-y-5 text-ink-muted">
                <p>{c.greeting}</p>
                {c.letter.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <div className="pt-4">
                <p className="font-display text-2xl italic text-forest">
                  {principal.name}
                </p>
                <p className="mt-1 text-xs text-ink-subtle">{principal.role}</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-24">
        <Container>
          <Eyebrow tone="accent" className="mb-8">
            {c.teamEyebrow}
          </Eyebrow>
          <div className="grid border-t border-l border-rule md:grid-cols-3">
            {seniorTeam.map((leader) => (
              <article
                key={leader.id}
                className="border-r border-b border-rule bg-ivory-warm p-8"
              >
                <LeaderAvatar
                  src={leader.image}
                  alt={leader.name}
                  initials={leader.initials}
                />
                <p className="type-eyebrow text-terracotta-text">
                  {leader.departmentLabel}
                </p>
                <h3 className="font-display mt-2 text-2xl text-forest">
                  {leader.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-ink-muted">
                  {leader.role}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  {leader.bio}
                </p>
                <p className="mt-5 text-xs text-ink-subtle">
                  {leader.credentials}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-12">
            <ButtonLink href="/faculty" variant="link">
              {c.viewFaculty} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </Container>
      </section>
    </PublicShell>
  );
}
