"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PublicShell } from "@/components/editorial/PublicShell";
import { PageHero } from "@/components/editorial/PageHero";
import { FacultyDirectory } from "@/components/editorial/FacultyDirectory";
import { GalleryClient } from "@/components/editorial/GalleryClient";
import { NewsIndex } from "@/components/editorial/NewsIndex";
import { EventsCalendarClient } from "@/components/editorial/EventsCalendarClient";
import { FaqClient } from "@/components/editorial/FaqClient";
import { ContactClient } from "@/components/editorial/ContactClient";
import { AdmissionWizard } from "@/components/editorial/AdmissionWizard";
import { AdmissionStatusLookup } from "@/components/editorial/AdmissionStatusLookup";
import { WillowbrookCrest } from "@/components/brand/WillowbrookMarks";
import { ButtonLink, Container, EditorialTag, Eyebrow, HairlineRule } from "@/components/ui";
import { useLocalizedData, usePageCopy } from "@/lib/i18n/useLocalizedData";

export function FacultyView() {
  const copy = usePageCopy();
  return (
    <PublicShell>
      <PageHero
        eyebrow={copy.faculty.eyebrow}
        title={copy.faculty.title}
        description={copy.faculty.description}
        breadcrumbs={[
          { label: copy.breadcrumbs.home, href: "/" },
          { label: copy.breadcrumbs.about, href: "/about" },
          { label: copy.breadcrumbs.faculty },
        ]}
      />
      <FacultyDirectory />
    </PublicShell>
  );
}

export function ActivitiesView() {
  const copy = usePageCopy();
  const { activities } = useLocalizedData();
  const c = copy.activities;

  return (
    <PublicShell>
      <PageHero
        eyebrow={c.eyebrow}
        title={c.title}
        description={c.description}
        breadcrumbs={[
          { label: copy.breadcrumbs.home, href: "/" },
          { label: copy.breadcrumbs.campusLife, href: "/campus-life" },
          { label: copy.breadcrumbs.activities },
        ]}
      />
      <section className="py-16 lg:py-24">
        <Container>
          <div className="divide-y divide-rule border-t border-b border-rule">
            {activities.map((act, idx) => (
              <div
                key={act.name}
                className="grid gap-5 py-8 md:grid-cols-12 md:items-center"
              >
                <span className="type-eyebrow tabular-nums text-terracotta-text md:col-span-1">
                  0{idx + 1}
                </span>
                <div className="md:col-span-4">
                  <h2 className="font-display text-2xl text-forest">{act.name}</h2>
                  <p className="mt-1 text-xs tabular-nums text-ink-subtle">
                    {act.schedule}
                  </p>
                </div>
                <p className="type-body text-ink-muted md:col-span-5">
                  {act.summary}
                </p>
                <div className="md:col-span-2 md:text-right">
                  <EditorialTag>{act.grades}</EditorialTag>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-ink-muted">{c.portalNote}</p>
            <ButtonLink href="/contact" variant="secondary">
              {c.askBtn}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </PublicShell>
  );
}

export function GalleryView() {
  const copy = usePageCopy();
  return (
    <PublicShell>
      <PageHero
        eyebrow={copy.gallery.eyebrow}
        title={copy.gallery.title}
        description={copy.gallery.description}
        breadcrumbs={[
          { label: copy.breadcrumbs.home, href: "/" },
          { label: copy.breadcrumbs.gallery },
        ]}
      />
      <GalleryClient />
    </PublicShell>
  );
}

export function NewsView() {
  const copy = usePageCopy();
  return (
    <PublicShell>
      <PageHero
        eyebrow={copy.news.eyebrow}
        title={copy.news.title}
        description={copy.news.description}
        breadcrumbs={[
          { label: copy.breadcrumbs.home, href: "/" },
          { label: copy.breadcrumbs.news },
        ]}
      />
      <NewsIndex />
    </PublicShell>
  );
}

export function NewsArticleView({ slug }: { slug: string }) {
  const copy = usePageCopy();
  const { news } = useLocalizedData();
  const article = news.find((a) => a.slug === slug);
  if (!article) return null;
  const related = news.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <PublicShell>
      <PageHero
        size="article"
        eyebrow={`${article.categoryLabel} · ${article.displayDate}`}
        title={article.title}
        description={`${article.author} · ${article.readTime}`}
        breadcrumbs={[
          { label: copy.breadcrumbs.home, href: "/" },
          { label: copy.breadcrumbs.news, href: "/news" },
          { label: article.categoryLabel },
        ]}
      />

      <article className="border-b border-rule py-10 lg:py-16">
        <Container className="max-w-4xl">
          <div className="relative mb-12 aspect-[16/10] w-full bg-ivory-muted">
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <div className="mx-auto max-w-2xl space-y-6">
            <p className="font-display text-2xl leading-relaxed text-forest">
              {article.excerpt}
            </p>
            <HairlineRule />
            {article.body.map((para, i) => (
              <p key={i} className="type-body text-[16.5px] leading-[1.82] text-charcoal">
                {para}
              </p>
            ))}
            <div className="pt-8">
              <Link href="/news" className="editorial-link text-forest">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {copy.news.backLabel}
              </Link>
            </div>
          </div>
        </Container>
      </article>

      <section className="py-16 lg:py-20">
        <Container>
          <Eyebrow tone="accent" className="mb-8">
            {copy.news.furtherEyebrow}
          </Eyebrow>
          <div className="grid gap-8 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/news/${item.slug}`}
                className="group border-t border-rule pt-5"
              >
                <p className="type-eyebrow text-ink-subtle">
                  {item.categoryLabel} · {item.displayDate}
                </p>
                <h3 className="font-display mt-2 text-xl text-forest transition-colors group-hover:text-terracotta-text">
                  {item.title}
                </h3>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </PublicShell>
  );
}

export function EventsView() {
  const copy = usePageCopy();
  return (
    <PublicShell>
      <PageHero
        size="compact"
        eyebrow={copy.events.eyebrow}
        title={copy.events.title}
        description={copy.events.description}
        breadcrumbs={[
          { label: copy.breadcrumbs.home, href: "/" },
          { label: copy.breadcrumbs.events },
        ]}
      />
      <EventsCalendarClient />
    </PublicShell>
  );
}

export function FaqView() {
  const copy = usePageCopy();
  return (
    <PublicShell>
      <PageHero
        size="compact"
        eyebrow={copy.faq.eyebrow}
        title={copy.faq.title}
        description={copy.faq.description}
        breadcrumbs={[
          { label: copy.breadcrumbs.home, href: "/" },
          { label: copy.breadcrumbs.faq },
        ]}
      />
      <FaqClient />
    </PublicShell>
  );
}

export function ContactView() {
  const copy = usePageCopy();
  return (
    <PublicShell>
      <PageHero
        size="compact"
        eyebrow={copy.contactHero.eyebrow}
        title={copy.contactHero.title}
        description={copy.contactHero.description}
        breadcrumbs={[
          { label: copy.breadcrumbs.home, href: "/" },
          { label: copy.breadcrumbs.contact },
        ]}
      />
      <ContactClient />
    </PublicShell>
  );
}

export function AdmissionApplyView() {
  const copy = usePageCopy();
  return (
    <PublicShell>
      <PageHero
        size="compact"
        eyebrow={copy.admissions.applyHeroEyebrow}
        title={copy.admissions.applyHeroTitle}
        description={copy.admissions.applyHeroDesc}
        breadcrumbs={[
          { label: copy.breadcrumbs.home, href: "/" },
          { label: copy.breadcrumbs.admissions, href: "/admissions" },
          { label: copy.breadcrumbs.apply },
        ]}
      />
      <AdmissionWizard />
    </PublicShell>
  );
}

export function AdmissionStatusView() {
  const copy = usePageCopy();
  return (
    <PublicShell>
      <PageHero
        size="compact"
        eyebrow={copy.admissions.statusHeroEyebrow}
        title={copy.admissions.statusHeroTitle}
        description={copy.admissions.statusHeroDesc}
        breadcrumbs={[
          { label: copy.breadcrumbs.home, href: "/" },
          { label: copy.breadcrumbs.admissions, href: "/admissions" },
          { label: copy.breadcrumbs.status },
        ]}
      />
      <AdmissionStatusLookup />
    </PublicShell>
  );
}

export function PrivacyView() {
  const copy = usePageCopy();
  return (
    <PublicShell>
      <PageHero
        eyebrow={copy.privacy.eyebrow}
        title={copy.privacy.title}
        description={copy.privacy.description}
        breadcrumbs={[
          { label: copy.breadcrumbs.home, href: "/" },
          { label: copy.breadcrumbs.privacy },
        ]}
      />
      <section className="py-16 lg:py-24">
        <Container className="max-w-3xl space-y-10">
          {copy.privacy.sections.map((sec) => (
            <div key={sec.title} className="space-y-3">
              <h2 className="type-h3 text-forest">{sec.title}</h2>
              <p className="type-body text-ink-muted">{sec.body}</p>
              <HairlineRule className="pt-4" />
            </div>
          ))}
        </Container>
      </section>
    </PublicShell>
  );
}

export function TermsView() {
  const copy = usePageCopy();
  return (
    <PublicShell>
      <PageHero
        eyebrow={copy.terms.eyebrow}
        title={copy.terms.title}
        description={copy.terms.description}
        breadcrumbs={[
          { label: copy.breadcrumbs.home, href: "/" },
          { label: copy.breadcrumbs.terms },
        ]}
      />
      <section className="py-16 lg:py-24">
        <Container className="max-w-3xl space-y-10">
          {copy.terms.sections.map((sec) => (
            <div key={sec.title} className="space-y-3">
              <h2 className="type-h3 text-forest">{sec.title}</h2>
              <p className="type-body text-ink-muted">{sec.body}</p>
              <HairlineRule className="pt-4" />
            </div>
          ))}
        </Container>
      </section>
    </PublicShell>
  );
}

export function NotFoundView() {
  const copy = usePageCopy();
  return (
    <PublicShell>
      <section className="flex min-h-[70vh] items-center py-28">
        <Container className="max-w-2xl text-center">
          <div className="mb-7 flex justify-center">
            <WillowbrookCrest size={52} className="text-forest/80" />
          </div>
          <div className="mb-4 flex justify-center">
            <Eyebrow tone="accent">{copy.notFound.eyebrow}</Eyebrow>
          </div>
          <h1 className="type-display text-forest">{copy.notFound.title}</h1>
          <p className="type-lead mt-5 text-ink-muted">
            {copy.notFound.description}
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3.5">
            <ButtonLink href="/" variant="primary" size="md">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {copy.notFound.homeBtn}
            </ButtonLink>
            <ButtonLink href="/admissions" variant="secondary" size="md">
              {copy.notFound.admissionsBtn}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </PublicShell>
  );
}
