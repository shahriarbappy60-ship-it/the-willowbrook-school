"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
} from "lucide-react";
import { motion } from "motion/react";
import {
  ButtonLink,
  Container,
  Dialog,
  Eyebrow,
  HairlineRule,
  SectionHeader,
  Tabs,
} from "@/components/ui";
import { SiteHeader } from "@/components/editorial/SiteHeader";
import { SiteFooter } from "@/components/editorial/SiteFooter";
import { ImageReveal, Reveal, RuleDraw } from "@/components/editorial/Reveal";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import {
  CLASS_PROGRAMS,
  FACULTY,
  GALLERY_ITEMS,
  NEWS_ARTICLES,
  SCHOOL,
  SCHOOL_EVENTS,
  TESTIMONIALS,
} from "@/data/school";
import { cn } from "@/lib/cn";
import { EASE_EDITORIAL } from "@/lib/motion";

const HOME_GALLERY = [GALLERY_ITEMS[0], GALLERY_ITEMS[1], GALLERY_ITEMS[5]];

export function HomeExperience() {
  const { lang, t } = useLanguage();
  const [stage, setStage] = useState("Early Years");
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const stageTabs = [
    { id: "Early Years", label: t.home.stageEarly, count: 2 },
    { id: "Lower Primary", label: t.home.stageLower, count: 3 },
    { id: "Upper Primary", label: t.home.stageUpper, count: 2 },
  ];

  const visiblePrograms = CLASS_PROGRAMS.filter((c) => c.stage === stage);
  const leadProgram = visiblePrograms[0] ?? CLASS_PROGRAMS[0];
  const featuredNews = NEWS_ARTICLES.find((a) => a.featured) ?? NEWS_ARTICLES[0];
  const briefNews = NEWS_ARTICLES.filter((a) => a.slug !== featuredNews.slug).slice(0, 2);
  const currentQuote = TESTIMONIALS[activeTestimonial] ?? TESTIMONIALS[0];
  const activePlate = lightboxIdx !== null ? HOME_GALLERY[lightboxIdx] : null;
  const nextOpenMorning = SCHOOL_EVENTS[0];

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setLightboxIdx((i) => (i === null ? 0 : (i + 1) % HOME_GALLERY.length));
      } else if (e.key === "ArrowLeft") {
        setLightboxIdx((i) =>
          i === null ? 0 : (i - 1 + HOME_GALLERY.length) % HOME_GALLERY.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx]);

  return (
    <div className="min-h-screen bg-ivory">
      <SiteHeader overlayHero />

      <main id="main-content">
        {/* 1. CINEMATIC EDITORIAL HERO */}
        <section className="relative flex min-h-[88vh] w-full items-end overflow-hidden bg-forest-deep">
          <Image
            src="/images/hero-courtyard.jpg"
            alt="Sunlit arched courtyard of The Willowbrook School shaded by a mature weeping willow tree"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-forest-deep/92 via-forest-deep/48 to-forest-deep/30"
          />

          <Container className="relative z-10 pb-12 pt-32 sm:pb-16 lg:pb-18">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                >
                  <Eyebrow tone="light" className="mb-4">
                    {t.home.heroEyebrow}
                  </Eyebrow>
                </motion.div>
                <motion.h1
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.05, ease: EASE_EDITORIAL }}
                  className={cn(
                    "type-hero text-ivory",
                    lang === "bn" && "leading-[1.2] tracking-normal"
                  )}
                >
                  {t.home.heroLine1}
                  <em
                    className={cn(
                      "italic font-light text-sage",
                      lang === "bn" && "pr-2.5"
                    )}
                  >
                    {t.home.heroWonder}
                  </em>
                  {t.home.heroLine2}
                </motion.h1>
                <motion.p
                  lang={lang === "bn" ? "en" : "bn"}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1, ease: EASE_EDITORIAL }}
                  className="font-bengali-serif mt-4 text-lg text-ivory/90 sm:text-xl"
                >
                  {t.brand.taglineEcho}
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12, ease: EASE_EDITORIAL }}
                className="flex flex-col items-start gap-4 border-t border-ivory/25 pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
              >
                <p className="text-[14.5px] leading-relaxed text-ivory/90 max-w-sm">
                  {t.home.heroCtaText}{" "}
                  <strong className="font-semibold text-ivory">
                    {SCHOOL.activeSession}
                  </strong>{" "}
                  {t.home.heroCtaSuffix}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <ButtonLink
                    href="/contact"
                    size="md"
                    className="border-ivory bg-ivory text-forest hover:bg-sage hover:border-sage"
                  >
                    {t.home.bookVisit}
                  </ButtonLink>
                  <ButtonLink href="/admissions/apply" variant="outlineDark" size="md">
                    {t.home.applyOnline}
                  </ButtonLink>
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* 2. QUICK PARENT ESSENTIALS STRIP */}
        <section
          aria-label="Key school information"
          className="border-b border-rule bg-ivory-warm"
        >
          <Container>
            <div className="grid divide-y divide-rule text-[13px] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              <div className="py-4 lg:pr-6">
                <span className="type-eyebrow block text-[10px] text-ink-subtle">
                  {t.home.stripGradesLabel}
                </span>
                <span className="mt-1 block font-medium text-forest">
                  {t.home.stripGradesValue}
                </span>
              </div>
              <div className="py-4 sm:pl-6 lg:px-6">
                <span className="type-eyebrow block text-[10px] text-ink-subtle">
                  {t.home.stripHoursLabel}
                </span>
                <span className="mt-1 block font-medium tabular-nums text-forest">
                  {t.brand.hours}
                </span>
              </div>
              <Link
                href="/events"
                className="group py-4 transition-colors hover:text-terracotta-text lg:px-6"
              >
                <span className="type-eyebrow block text-[10px] text-terracotta-text">
                  {t.home.stripOpenLabel}
                </span>
                <span className="mt-1 inline-flex items-center gap-1.5 font-medium text-forest group-hover:text-terracotta-text">
                  {nextOpenMorning.day} {nextOpenMorning.month} · {nextOpenMorning.time}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
              <Link
                href="/admissions/status"
                className="group py-4 sm:pl-6 transition-colors hover:text-terracotta-text"
              >
                <span className="type-eyebrow block text-[10px] text-ink-subtle">
                  {t.home.stripAppliedLabel}
                </span>
                <span className="mt-1 inline-flex items-center gap-1.5 font-medium text-forest group-hover:text-terracotta-text">
                  {t.home.stripStatusLink}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </Container>
        </section>

        {/* 3. SCHOOL INTRODUCTION + STAT LEDGER */}
        <section className="border-b border-rule py-18 lg:py-24">
          <Container>
            <div className="grid gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-4">
                <Eyebrow tone="accent">{t.home.schoolEyebrow}</Eyebrow>
                <p className="mt-3 text-[13px] text-ink-subtle">
                  {t.home.schoolMeta}
                </p>
              </Reveal>
              <Reveal delay={0.06} className="lg:col-span-8">
                <h2 className="type-display text-forest max-w-3xl">
                  {t.home.schoolHeading1}
                  <em className="italic font-light text-terracotta-text">
                    {t.home.schoolHeadingItalic}
                  </em>
                  {t.home.schoolHeading2}
                </h2>
                <p className="type-lead mt-6 max-w-2xl text-ink-muted">
                  {t.home.schoolLead}
                </p>
                <div className="mt-7">
                  <ButtonLink href="/about" variant="link">
                    {t.home.discoverStory} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </div>
              </Reveal>
            </div>

            <RuleDraw className="my-12 lg:my-14" />

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {t.home.stats.map((stat, idx) => (
                <Reveal key={stat.label} delay={idx * 0.05}>
                  <div className="border-l border-rule-strong pl-5">
                    <p className="font-display text-5xl leading-none tracking-[-0.02em] text-forest tabular-nums">
                      {stat.value}
                    </p>
                    <p className="mt-2.5 text-[14.5px] font-medium text-forest">
                      {stat.label}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-subtle">{stat.note}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* 4. EDUCATIONAL PHILOSOPHY */}
        <section className="border-b border-rule bg-sage py-18 lg:py-24">
          <Container>
            <SectionHeader
              eyebrow={t.home.philEyebrow}
              title={t.home.philTitle}
              action={
                <ButtonLink href="/philosophy" variant="link">
                  {t.home.philLink} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              }
              className="mb-12 [&_span.text-terracotta-text]:text-forest"
            />
            <div className="grid gap-x-10 gap-y-10 border-t border-forest/20 pt-10 md:grid-cols-2 lg:grid-cols-4">
              {t.home.pillars.map((pillar, i) => (
                <Reveal key={pillar.numeral} delay={i * 0.06}>
                  <span className="type-eyebrow tabular-nums text-forest/85">
                    {pillar.numeral}
                  </span>
                  <h3 className="font-display mt-2.5 text-2xl text-forest">
                    {pillar.title}
                  </h3>
                  <p
                    lang={lang === "bn" ? "en" : "bn"}
                    className="font-bengali-serif mt-1 text-sm text-forest/85"
                  >
                    {pillar.echo}
                  </p>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-forest/90">
                    {pillar.desc}
                  </p>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* 5. ACADEMIC PROGRAMS */}
        <section className="border-b border-rule py-18 lg:py-24">
          <Container>
            <SectionHeader
              eyebrow={t.home.acadEyebrow}
              title={t.home.acadTitle}
              action={
                <ButtonLink href="/academics" variant="secondary" size="sm">
                  {t.home.viewAllClasses}
                </ButtonLink>
              }
              className="mb-8"
            />

            <Tabs
              tabs={stageTabs}
              activeId={stage}
              onChange={setStage}
              layoutId="home-stage-tabs"
              ariaLabel="Academic stages"
              className="mb-10"
            />

            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-muted">
                  <Image
                    src="/images/library-atelier.jpg"
                    alt={leadProgram.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <p className="type-caption mt-3">
                  {leadProgram.stage} · {leadProgram.sections.join(" · ")}
                </p>
              </div>

              <div className="border-t border-rule lg:col-span-7">
                {visiblePrograms.map((program) => (
                  <Link
                    key={program.slug}
                    href={`/academics/${program.slug}`}
                    className="group block border-b border-rule py-6 transition-colors hover:bg-ivory-warm/80"
                  >
                    <div className="flex items-start justify-between gap-6">
                      <div>
                        <p className="type-eyebrow text-terracotta-text">
                          {program.ageRange} · {t.home.maxLearners} {program.classSize}{" "}
                          {t.home.learnersWord}
                        </p>
                        <h3 className="font-display mt-1.5 text-3xl text-forest transition-colors group-hover:text-terracotta-text">
                          {program.title}
                        </h3>
                        <p className="mt-2 max-w-xl text-[14.5px] leading-relaxed text-ink-muted">
                          {program.summary}
                        </p>
                      </div>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="mt-2 h-5 w-5 shrink-0 text-forest/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-terracotta-text"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* 6. PRINCIPAL'S MESSAGE */}
        <section className="border-b border-rule bg-ivory-muted/55 py-18 lg:py-24">
          <Container>
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <ImageReveal className="lg:col-span-4">
                <div className="relative aspect-[3/4] w-full bg-ivory-muted">
                  <Image
                    src="/images/principal-portrait.jpg"
                    alt="Dr. Nandita Rahman, Principal of The Willowbrook School"
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover object-top"
                  />
                </div>
              </ImageReveal>

              <Reveal delay={0.08} className="lg:col-span-8 lg:pl-8">
                <Eyebrow tone="accent" className="mb-4">
                  {t.home.principalEyebrow}
                </Eyebrow>
                <blockquote className="font-display text-3xl leading-[1.25] text-forest sm:text-4xl lg:text-[2.45rem]">
                  {t.home.principalQuote}
                </blockquote>
                <HairlineRule className="my-7 max-w-md" />
                <p className="type-body max-w-2xl text-ink-muted">
                  {t.home.principalBody}
                </p>
                <div className="mt-7 flex flex-wrap items-end justify-between gap-6">
                  <div>
                    <p className="font-display text-xl text-forest">
                      {t.home.principalName}
                    </p>
                    <p className="mt-0.5 text-[13px] text-ink-muted">
                      {t.home.principalRole}
                    </p>
                  </div>
                  <ButtonLink href="/leadership" variant="link">
                    {t.home.readFullLetter} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>

        {/* 7. CAMPUS LIFE & DAILY RHYTHM */}
        <section className="bg-forest py-18 text-ivory lg:py-24">
          <Container>
            <SectionHeader
              tone="light"
              eyebrow={t.home.campusEyebrow}
              title={t.home.campusTitle}
              description={t.home.campusDesc}
              action={
                <ButtonLink href="/facilities" variant="outlineDark" size="sm">
                  {t.home.exploreFacilities}
                </ButtonLink>
              }
              className="mb-12"
            />
            <div className="grid divide-y divide-rule-dark border-t border-b border-rule-dark sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {t.home.rhythm.map((slot) => (
                <div key={slot.time} className="py-7 sm:px-6 lg:first:pl-0 lg:last:pr-0">
                  <span className="type-eyebrow tabular-nums text-sage/85">
                    {slot.time}
                  </span>
                  <h3 className="font-display mt-3 text-2xl text-ivory">
                    {slot.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-sage/80">
                    {slot.desc}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* 8. EDUCATORS LEDGER */}
        <section className="border-b border-rule py-18 lg:py-24">
          <Container>
            <SectionHeader
              eyebrow={t.home.educatorsEyebrow}
              title={t.home.educatorsTitle}
              action={
                <ButtonLink href="/faculty" variant="secondary" size="sm">
                  {t.home.fullDirectory}
                </ButtonLink>
              }
              className="mb-10"
            />
            <div className="grid border-t border-rule sm:grid-cols-2 lg:grid-cols-4">
              {FACULTY.slice(0, 4).map((member) => (
                <article
                  key={member.id}
                  className="flex flex-col justify-between border-b border-rule py-7 pr-6 sm:border-r sm:pl-6 sm:first:pl-0 sm:last:border-r-0 lg:first:pl-0"
                >
                  <div>
                    <div className="mb-4 flex h-11 w-11 items-center justify-center border border-forest/25 bg-ivory-warm font-display text-base text-forest">
                      {member.initials}
                    </div>
                    <p className="type-eyebrow text-terracotta-text">
                      {member.department}
                    </p>
                    <h3 className="font-display mt-1.5 text-2xl text-forest">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-[13px] font-medium text-ink-muted">
                      {member.role}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>

        {/* 9. JOURNAL & UPCOMING EVENTS */}
        <section className="border-b border-rule bg-ivory-warm py-18 lg:py-24">
          <Container>
            <div className="grid gap-14 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="mb-8 flex items-end justify-between gap-4 border-b border-rule pb-5">
                  <div>
                    <Eyebrow tone="accent" className="mb-2.5">
                      {t.home.journalEyebrow}
                    </Eyebrow>
                    <h2 className="type-h2 text-forest">{t.home.journalTitle}</h2>
                  </div>
                  <Link href="/news" className="editorial-link text-forest">
                    {t.home.allArticles}
                  </Link>
                </div>

                <article className="group">
                  <Link href={`/news/${featuredNews.slug}`} className="block">
                    <p className="type-eyebrow text-terracotta-text">
                      {featuredNews.category} · {featuredNews.displayDate}
                    </p>
                    <h3 className="font-display mt-2 text-3xl leading-[1.16] text-forest transition-colors group-hover:text-terracotta-text">
                      {featuredNews.title}
                    </h3>
                    <p className="type-body mt-3 max-w-xl text-ink-muted">
                      {featuredNews.excerpt}
                    </p>
                  </Link>
                </article>

                <div className="mt-8 divide-y divide-rule border-t border-rule">
                  {briefNews.map((article) => (
                    <Link
                      key={article.slug}
                      href={`/news/${article.slug}`}
                      className="group block py-5"
                    >
                      <p className="type-eyebrow text-ink-subtle">
                        {article.category} · {article.displayDate}
                      </p>
                      <h3 className="font-display mt-1.5 text-xl text-forest transition-colors group-hover:text-terracotta-text">
                        {article.title}
                      </h3>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-rule lg:pl-10">
                <div className="mb-8 flex items-end justify-between gap-4 border-b border-rule pb-5">
                  <div>
                    <Eyebrow tone="accent" className="mb-2.5">
                      {t.home.calendarEyebrow}
                    </Eyebrow>
                    <h2 className="type-h2 text-forest">{t.home.calendarTitle}</h2>
                  </div>
                  <Link href="/events" className="editorial-link text-forest">
                    {t.home.fullCalendar}
                  </Link>
                </div>

                <div className="divide-y divide-rule">
                  {SCHOOL_EVENTS.slice(0, 4).map((evt) => (
                    <Link
                      key={evt.id}
                      href="/events"
                      className="group flex items-start gap-5 py-5 first:pt-0"
                    >
                      <div className="w-12 shrink-0 text-center">
                        <span className="font-display block text-3xl leading-none tabular-nums text-forest">
                          {evt.day}
                        </span>
                        <span className="type-eyebrow mt-1 block text-[10px] text-terracotta-text">
                          {evt.month}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-xl leading-snug text-forest transition-colors group-hover:text-terracotta-text">
                          {evt.title}
                        </h3>
                        <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-muted">
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            {evt.time}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3" aria-hidden="true" />
                            {evt.location}
                          </span>
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 10. PARENT REFLECTIONS */}
        <section className="border-b border-rule bg-sage-soft py-18 lg:py-22">
          <Container className="max-w-4xl text-center">
            <div className="mb-5 flex justify-center">
              <Eyebrow tone="muted">{t.home.reflectionsEyebrow}</Eyebrow>
            </div>
            <blockquote className="font-display text-2xl leading-[1.35] text-forest sm:text-3xl lg:text-[2.15rem]">
              “{currentQuote.quote}”
            </blockquote>
            <p className="mt-6 font-medium text-forest">{currentQuote.author}</p>
            <p className="mt-0.5 text-xs text-ink-muted">{currentQuote.relation}</p>

            <div
              role="tablist"
              aria-label="Select parent reflection"
              className="mt-6 flex justify-center gap-1"
            >
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={idx === activeTestimonial}
                  aria-label={`Reflection from ${item.author}`}
                  onClick={() => setActiveTestimonial(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowRight") {
                      setActiveTestimonial((idx + 1) % TESTIMONIALS.length);
                    } else if (e.key === "ArrowLeft") {
                      setActiveTestimonial(
                        (idx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                      );
                    }
                  }}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-1.5 cursor-pointer"
                >
                  <span
                    className={cn(
                      "block h-[2px] transition-all",
                      idx === activeTestimonial
                        ? "w-10 bg-forest"
                        : "w-5 bg-forest/30 hover:bg-forest/55"
                    )}
                  />
                </button>
              ))}
            </div>
          </Container>
        </section>

        {/* 11. CURATED UNIQUE PLATES */}
        <section className="border-b border-rule py-18 lg:py-24">
          <Container>
            <SectionHeader
              eyebrow={t.home.galleryEyebrow}
              title={t.home.galleryTitle}
              action={
                <ButtonLink href="/gallery" variant="link">
                  {t.home.viewFullGallery} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              }
              className="mb-10"
            />
            <div className="grid gap-5 md:grid-cols-12">
              {HOME_GALLERY.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className={cn(
                    "group relative overflow-hidden bg-ivory-muted text-left cursor-pointer",
                    idx === 0 && "aspect-[16/10] md:col-span-6",
                    idx === 1 && "aspect-[3/4] md:col-span-3",
                    idx === 2 && "aspect-[3/4] md:col-span-3"
                  )}
                >
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 45vw"
                    className={cn(
                      "object-cover transition-transform duration-700 group-hover:scale-[1.03]",
                      idx === 2 && "object-top"
                    )}
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-deep/80 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="type-eyebrow block text-[10px] text-sage">
                      {item.album}
                    </span>
                    <span className="font-display mt-0.5 block text-lg text-ivory">
                      {item.title}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </Container>
        </section>

        {/* 12. VISIT CTA */}
        <section className="py-20 lg:py-26">
          <Container className="max-w-3xl text-center">
            <div className="mb-4 flex justify-center">
              <Eyebrow tone="accent">{t.home.ctaEyebrow}</Eyebrow>
            </div>
            <h2 className="type-display text-forest">{t.home.ctaTitle}</h2>
            <p className="type-lead mt-5 text-ink-muted">{t.home.ctaDesc}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3.5">
              <ButtonLink href="/contact" variant="primary" size="lg">
                <Calendar className="h-4 w-4" aria-hidden="true" /> {t.home.bookAVisit}
              </ButtonLink>
              <ButtonLink href="/admissions/apply" variant="secondary" size="lg">
                {t.home.applyOnline}
              </ButtonLink>
            </div>
          </Container>
        </section>
      </main>

      <SiteFooter />

      <Dialog
        open={Boolean(activePlate)}
        onClose={() => setLightboxIdx(null)}
        title={activePlate?.title ?? ""}
        description={activePlate?.caption}
        maxWidthClass="max-w-3xl"
        footer={
          lightboxIdx !== null ? (
            <div className="flex w-full items-center justify-between">
              <span className="text-xs tabular-nums text-ink-muted">
                {t.home.plateLabel} {lightboxIdx + 1} {t.home.ofLabel}{" "}
                {HOME_GALLERY.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous photograph"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + HOME_GALLERY.length) % HOME_GALLERY.length
                    )
                  }
                  className="inline-flex h-10 w-10 items-center justify-center border border-rule-strong text-forest hover:border-forest cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next photograph"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % HOME_GALLERY.length)
                  }
                  className="inline-flex h-10 w-10 items-center justify-center border border-rule-strong text-forest hover:border-forest cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : undefined
        }
      >
        {activePlate && (
          <div className="relative aspect-[16/10] w-full bg-forest-deep">
            <Image
              src={activePlate.image}
              alt={activePlate.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 720px"
              className="object-contain"
            />
          </div>
        )}
      </Dialog>
    </div>
  );
}
