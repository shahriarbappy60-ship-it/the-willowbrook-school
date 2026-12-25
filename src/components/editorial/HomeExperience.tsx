"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileSearch,
  HelpCircle,
  Phone,
  GraduationCap,
  CalendarDays,
  ClipboardCheck,
  Mail,
} from "lucide-react";
import { motion } from "motion/react";
import { ButtonLink, Container, Dialog, Eyebrow } from "@/components/ui";
import { SiteHeader } from "@/components/editorial/SiteHeader";
import { SiteFooter } from "@/components/editorial/SiteFooter";
import { Reveal } from "@/components/editorial/Reveal";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { GALLERY_ITEMS, NEWS_ARTICLES, SCHOOL, SCHOOL_EVENTS } from "@/data/school";
import { cn } from "@/lib/cn";
import { EASE_EDITORIAL } from "@/lib/motion";

// Three distinct campus scenes matching captions accurately (garden, library, art atelier)
const HOME_GALLERY = [GALLERY_ITEMS[2], GALLERY_ITEMS[1], GALLERY_ITEMS[3]];

export function HomeExperience() {
  const { lang, t } = useLanguage();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const activePlate = lightboxIdx !== null ? HOME_GALLERY[lightboxIdx] : null;
  const telHref = `tel:${SCHOOL.contact.phone.replace(/\s+/g, "")}`;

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
        {/* Mobile homepage — matched to the supplied visual reference */}
        <section className="bg-[var(--m-cream)] pt-[68px] lg:hidden">
          <div className="relative h-[63.5svh] min-h-[460px] max-h-[560px] overflow-hidden bg-[var(--m-green)]">
            <Image
              src="/images/hero-courtyard.jpg"
              alt="The Willowbrook School courtyard"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[60%_55%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--m-green)] via-[var(--m-green)]/25 to-[var(--m-green)]/5" />
            <div className="absolute inset-x-0 bottom-0 px-5 pb-6 text-white sm:px-8 sm:pb-8">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.19em] text-[var(--m-peach)]">
                {t.home.mobile.eyebrow}
              </p>
              <h1 className="max-w-[19ch] font-display text-[2.45rem] leading-[1.04] tracking-[-0.035em] sm:text-5xl">
                {t.home.mobile.title}{" "}
                <em className="font-normal text-[var(--m-peach)]">{t.home.mobile.highlight}</em>
                {t.home.mobile.ending}
              </h1>
              <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-white/85 sm:text-base">
                {t.home.mobile.subtitle}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <ButtonLink
                  href="/admissions/apply"
                  className="min-h-[42px] rounded-md border-0 bg-[var(--m-gold)] px-4 text-sm font-semibold text-[var(--m-green)] hover:bg-[#f6c66d]"
                >
                  {t.home.mobile.apply}
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-md border border-white/75 px-4 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  {t.home.mobile.visit}
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <Link
            href="/admissions"
            className="flex min-h-[36px] items-center justify-between border-b border-[#d9cda9] bg-[#f1ead7] px-5 py-2.5 text-[var(--m-green)]"
          >
            <span className="flex items-center gap-3 text-[13px] font-semibold sm:text-sm">
              <GraduationCap className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
              {t.home.mobile.admissionsBanner}
            </span>
            <ChevronRight className="h-5 w-5 shrink-0" aria-hidden="true" />
          </Link>

          <div className="bg-[#e9eee8] px-5 py-5 sm:px-8">
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href="/admissions"
                className="flex min-h-[55px] items-center gap-2.5 rounded-[8px] border border-[var(--m-green)]/15 bg-white/35 px-3 py-2.5 text-[var(--m-green)] transition-colors hover:bg-white/70"
              >
                <FileSearch className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[14px] font-semibold leading-tight">{t.home.mobile.admissionCard}</span>
                  <span className="mt-1 block text-[11px] leading-tight text-[var(--m-green)]/75">{t.home.mobile.admissionCardSub}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--m-green)]/65" aria-hidden="true" />
              </Link>
              <Link
                href="/academics"
                className="flex min-h-[55px] items-center gap-2.5 rounded-[8px] border border-[var(--m-green)]/15 bg-white/35 px-3 py-2.5 text-[var(--m-green)] transition-colors hover:bg-white/70"
              >
                <CalendarDays className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[14px] font-semibold leading-tight">{t.home.mobile.routineCard}</span>
                  <span className="mt-1 block text-[11px] leading-tight text-[var(--m-green)]/75">{t.home.mobile.routineCardSub}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--m-green)]/65" aria-hidden="true" />
              </Link>
              <Link
                href="/login"
                className="flex min-h-[55px] items-center gap-2.5 rounded-[8px] border border-[var(--m-green)]/15 bg-white/35 px-3 py-2.5 text-[var(--m-green)] transition-colors hover:bg-white/70"
              >
                <ClipboardCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[14px] font-semibold leading-tight">{t.home.mobile.resultsCard}</span>
                  <span className="mt-1 block text-[11px] leading-tight text-[var(--m-green)]/75">{t.home.mobile.resultsCardSub}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--m-green)]/65" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="flex min-h-[55px] items-center gap-2.5 rounded-[8px] border border-[var(--m-green)]/15 bg-white/35 px-3 py-2.5 text-[var(--m-green)] transition-colors hover:bg-white/70"
              >
                <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[14px] font-semibold leading-tight">{t.home.mobile.contactCard}</span>
                  <span className="mt-1 block text-[11px] leading-tight text-[var(--m-green)]/75">{t.home.mobile.contactCardSub}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--m-green)]/65" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* 1. ART-DIRECTED HERO — desktop layout retained */}
        <section className="hidden relative pt-[68px] lg:pt-0 lg:flex lg:min-h-[82vh] lg:w-full lg:items-end lg:overflow-hidden lg:bg-forest-deep">
          {/* Unobstructed Courtyard Photo on Mobile/Tablet; Full-bleed Backdrop on Desktop */}
          <div className="relative h-[44svh] min-h-[280px] max-h-[430px] w-full overflow-hidden bg-forest-deep lg:absolute lg:inset-0 lg:h-full lg:min-h-0 lg:max-h-none">
            <Image
              src="/images/hero-courtyard.jpg"
              alt="Sunlit arched courtyard of The Willowbrook School shaded by a weeping willow tree"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[60%_56%] lg:object-center"
            />
            <div
              aria-hidden="true"
              className="hidden lg:block lg:absolute lg:inset-0 lg:bg-gradient-to-t lg:from-forest-deep/88 lg:via-forest-deep/38 lg:to-forest-deep/34"
            />
          </div>

          {/* Calm Ivory Plinth on Mobile/Tablet; Editorial Overlay on Desktop */}
          <div className="border-b border-rule bg-ivory py-9 sm:py-12 lg:relative lg:z-10 lg:w-full lg:border-b-0 lg:bg-transparent lg:pb-18 lg:pt-32">
            <Container>
              <div className="max-w-3xl">
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                  className="type-eyebrow mb-3.5 text-terracotta-text lg:mb-4 lg:text-sage"
                >
                  {t.home.heroEyebrow}
                </motion.p>
                <motion.h1
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.05, ease: EASE_EDITORIAL }}
                  className={cn(
                    "font-display font-normal text-forest lg:text-ivory",
                    lang === "bn"
                      ? "text-[2.15rem] leading-[1.24] tracking-normal sm:text-[2.85rem] lg:text-[4.65rem] lg:leading-[1.18]"
                      : "text-[2.45rem] leading-[1.06] tracking-[-0.025em] sm:text-[3.4rem] lg:type-hero"
                  )}
                >
                  {t.home.heroLine1}
                  <em
                    className={cn(
                      "italic font-light text-terracotta-text lg:text-sage",
                      lang === "bn" && "pr-2"
                    )}
                  >
                    {t.home.heroWonder}
                  </em>
                  {t.home.heroLine2}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.1, ease: EASE_EDITORIAL }}
                  className={cn(
                    "mt-4 max-w-lg text-[15.5px] leading-relaxed text-ink-muted sm:text-[16.5px] lg:mt-5 lg:max-w-xl lg:text-lg lg:text-ivory/90",
                    lang === "bn" && "leading-[1.72]"
                  )}
                >
                  {t.home.heroSub}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.14, ease: EASE_EDITORIAL }}
                  className="mt-7 flex flex-wrap items-center gap-5 sm:gap-6 lg:mt-8"
                >
                  <ButtonLink
                    href="/admissions/apply"
                    size="md"
                    className="lg:h-[50px] lg:px-8 lg:text-[14px] lg:border-ivory lg:bg-ivory lg:text-forest lg:hover:bg-sage lg:hover:border-sage"
                  >
                    {t.home.applyBtn}
                  </ButtonLink>
                  <Link
                    href="/contact"
                    className="editorial-link text-forest lg:text-ivory lg:hover:text-sage"
                  >
                    {t.home.visitLink}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </motion.div>
              </div>
            </Container>
          </div>
        </section>

        {/* 1b. QUICK ESSENTIALS STRIP — instant access to Hours, Phone, Status & FAQ */}
        <section
          aria-label="Quick information"
          className="hidden border-b border-rule bg-ivory-warm lg:block"
        >
          <Container>
            <div className="grid divide-y divide-rule sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              <div className="flex items-center gap-3.5 py-5 sm:pr-6 lg:px-6 lg:first:pl-0">
                <Clock className="h-4 w-4 shrink-0 text-terracotta-text" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                    {t.home.quickBar.hoursLabel}
                  </p>
                  <p className="mt-0.5 text-[14px] font-medium text-forest">
                    {t.home.quickBar.hoursValue}
                  </p>
                </div>
              </div>

              <a
                href={telHref}
                className="group flex items-center gap-3.5 py-5 transition-colors hover:text-terracotta-text sm:pl-6 lg:px-6"
              >
                <Phone className="h-4 w-4 shrink-0 text-terracotta-text" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                    {t.home.quickBar.callLabel}
                  </p>
                  <p className="mt-0.5 text-[14px] font-medium tabular-nums text-forest group-hover:text-terracotta-text">
                    {SCHOOL.contact.phone}
                  </p>
                </div>
              </a>

              <Link
                href="/admissions/status"
                className="group flex items-center gap-3.5 py-5 transition-colors sm:border-t sm:border-rule sm:pr-6 lg:border-t-0 lg:px-6"
              >
                <FileSearch className="h-4 w-4 shrink-0 text-terracotta-text" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                    {t.home.quickBar.statusLabel}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[14px] font-medium text-forest group-hover:text-terracotta-text">
                    <span className="truncate">{t.home.quickBar.statusValue}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </p>
                </div>
              </Link>

              <Link
                href="/faq"
                className="group flex items-center gap-3.5 py-5 transition-colors sm:border-t sm:border-rule sm:pl-6 lg:border-t-0 lg:px-6 lg:last:pr-0"
              >
                <HelpCircle className="h-4 w-4 shrink-0 text-terracotta-text" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                    {t.home.quickBar.faqLabel}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[14px] font-medium text-forest group-hover:text-terracotta-text">
                    <span className="truncate">{t.home.quickBar.faqValue}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </p>
                </div>
              </Link>
            </div>
          </Container>
        </section>

        {/* 2. QUIET INTRODUCTION & 3 ESSENTIAL NUMBERS */}
        <section className="border-b border-rule py-20 lg:py-28">
          <Container className="max-w-5xl">
            <Reveal>
              <p className="font-display text-2xl leading-[1.35] text-forest sm:text-3xl lg:text-[2.35rem]">
                {t.home.introText}
              </p>
              <div className="mt-8">
                <Link href="/about" className="editorial-link text-forest">
                  {t.home.introLink}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <div className="mt-16 grid gap-10 border-t border-rule pt-10 sm:grid-cols-3">
              {t.home.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-4xl leading-none tabular-nums text-forest sm:text-5xl">
                    {stat.value}
                  </p>
                  <p className="mt-2.5 text-sm text-ink-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* 3. ACADEMICS — 3 SIMPLE ROWS */}
        <section className="border-b border-rule bg-ivory-warm py-20 lg:py-28">
          <Container>
            <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
              <div>
                <Eyebrow tone="accent" className="mb-3">
                  {t.home.acadEyebrow}
                </Eyebrow>
                <h2 className="type-display text-forest">{t.home.acadTitle}</h2>
              </div>
              <Link href="/academics" className="editorial-link text-forest">
                {t.home.acadLink}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="divide-y divide-rule border-t border-b border-rule">
              {t.home.stages.map((stage) => (
                <Link
                  key={stage.id}
                  href={stage.href}
                  className="group grid gap-4 py-8 transition-colors hover:bg-ivory/80 md:grid-cols-12 md:items-center"
                >
                  <span className="type-eyebrow text-terracotta-text md:col-span-2">
                    {stage.ages}
                  </span>
                  <div className="md:col-span-4">
                    <h3 className="font-display text-3xl text-forest transition-colors group-hover:text-terracotta-text">
                      {stage.title}
                    </h3>
                    <p className="mt-1 text-xs text-ink-subtle">{stage.classes}</p>
                  </div>
                  <p className="text-[15.5px] leading-relaxed text-ink-muted md:col-span-5">
                    {stage.desc}
                  </p>
                  <div className="md:col-span-1 md:flex md:justify-end">
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-5 w-5 text-forest/50 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-terracotta-text"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        {/* 4. PRINCIPAL'S QUOTE */}
        <section className="border-b border-rule py-20 lg:py-28">
          <Container className="max-w-5xl">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="relative aspect-[3/4] overflow-hidden bg-ivory-muted lg:col-span-4">
                <Image
                  src="/images/principal-portrait.jpg"
                  alt="Dr. Nandita Rahman, Principal"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="lg:col-span-8 lg:pl-8">
                <Eyebrow tone="accent" className="mb-4">
                  {t.home.principalEyebrow}
                </Eyebrow>
                <blockquote className="font-display text-2xl leading-[1.3] text-forest sm:text-3xl lg:text-[2.25rem]">
                  {t.home.principalQuote}
                </blockquote>
                <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-rule pt-6">
                  <div>
                    <p className="font-display text-xl text-forest">
                      {t.home.principalName}
                    </p>
                    <p className="mt-0.5 text-sm text-ink-muted">
                      {t.home.principalRole}
                    </p>
                  </div>
                  <Link href="/leadership" className="editorial-link text-forest">
                    {t.home.principalLink}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 5. THREE DISTINCT CAMPUS SPACES (Garden, Library, Art Atelier) */}
        <section className="border-b border-rule bg-sage-soft py-20 lg:py-24">
          <Container>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <Eyebrow className="mb-3">{t.home.galleryEyebrow}</Eyebrow>
                <h2 className="type-h2 text-forest">{t.home.galleryTitle}</h2>
              </div>
              <Link href="/gallery" className="editorial-link text-forest">
                {t.home.galleryLink}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-12">
              {HOME_GALLERY.map((item, idx) => {
                const label =
                  t.home.galleryCaptions[
                    item.id as keyof typeof t.home.galleryCaptions
                  ] ?? item.title;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    aria-label={`View photo: ${label}`}
                    className={cn(
                      "group flex flex-col text-left cursor-pointer",
                      idx === 0 ? "md:col-span-6" : "md:col-span-3"
                    )}
                  >
                    <div
                      className={cn(
                        "relative w-full overflow-hidden bg-ivory-muted",
                        idx === 0 ? "aspect-[16/10]" : "aspect-[3/4]"
                      )}
                    >
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 45vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                    <span className="mt-3 text-sm font-medium text-forest transition-colors group-hover:text-terracotta-text">
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
          </Container>
        </section>

        {/* 6. NEWS & UPCOMING DATES (localized in EN & বাংলা) */}
        <section className="border-b border-rule py-20 lg:py-24">
          <Container>
            <div className="grid gap-14 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="mb-7 flex items-end justify-between gap-4 border-b border-rule pb-4">
                  <h2 className="type-h2 text-forest">{t.home.newsTitle}</h2>
                  <Link href="/news" className="editorial-link text-forest">
                    {t.home.allNews}
                  </Link>
                </div>
                <div className="divide-y divide-rule">
                  {NEWS_ARTICLES.slice(0, 3).map((article) => {
                    const localized =
                      t.home.newsItems[
                        article.slug as keyof typeof t.home.newsItems
                      ];
                    return (
                      <Link
                        key={article.slug}
                        href={`/news/${article.slug}`}
                        className="group block py-5 first:pt-0"
                      >
                        <p className="text-xs text-ink-subtle">
                          {localized?.date ?? article.displayDate}
                        </p>
                        <h3 className="font-display mt-1 text-2xl leading-snug text-forest transition-colors group-hover:text-terracotta-text">
                          {localized?.title ?? article.title}
                        </h3>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-rule lg:pl-10">
                <div className="mb-7 flex items-end justify-between gap-4 border-b border-rule pb-4">
                  <h2 className="type-h2 text-forest">{t.home.eventsTitle}</h2>
                  <Link href="/events" className="editorial-link text-forest">
                    {t.home.allEvents}
                  </Link>
                </div>
                <div className="divide-y divide-rule">
                  {SCHOOL_EVENTS.slice(0, 3).map((evt) => {
                    const localized =
                      t.home.eventItems[
                        evt.id as keyof typeof t.home.eventItems
                      ];
                    return (
                      <Link
                        key={evt.id}
                        href="/events"
                        className="group flex items-baseline gap-5 py-5 first:pt-0"
                      >
                        <span className="w-16 shrink-0 font-display text-2xl tabular-nums text-terracotta-text">
                          {localized?.day ?? evt.day}{" "}
                          <span className="font-sans text-[10px] font-semibold tracking-[0.12em] uppercase">
                            {localized?.month ?? evt.month}
                          </span>
                        </span>
                        <span className="font-display text-xl leading-snug text-forest transition-colors group-hover:text-terracotta-text">
                          {localized?.title ?? evt.title}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 7. SERENE ADMISSIONS INVITATION */}
        <section className="py-24 lg:py-32">
          <Container className="max-w-2xl text-center">
            <h2 className="type-display text-forest">{t.home.ctaTitle}</h2>
            <p className="mt-4 text-base text-ink-muted">{t.home.ctaDesc}</p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-6">
              <ButtonLink href="/admissions/apply" variant="primary" size="lg">
                {t.home.applyBtn}
              </ButtonLink>
              <Link href="/admissions/status" className="editorial-link text-forest">
                {t.home.statusLink}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Container>
        </section>
      </main>

      {/* 8. SIMPLE FOOTER */}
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
                  aria-label="Previous photo"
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
                  aria-label="Next photo"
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
