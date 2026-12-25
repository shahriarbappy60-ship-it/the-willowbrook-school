"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { ButtonLink, Container, Dialog, Eyebrow } from "@/components/ui";
import { SiteHeader } from "@/components/editorial/SiteHeader";
import { SiteFooter } from "@/components/editorial/SiteFooter";
import { Reveal } from "@/components/editorial/Reveal";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { GALLERY_ITEMS, NEWS_ARTICLES, SCHOOL_EVENTS } from "@/data/school";
import { cn } from "@/lib/cn";
import { EASE_EDITORIAL } from "@/lib/motion";

const HOME_GALLERY = [GALLERY_ITEMS[0], GALLERY_ITEMS[1], GALLERY_ITEMS[5]];

export function HomeExperience() {
  const { lang, t } = useLanguage();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const activePlate = lightboxIdx !== null ? HOME_GALLERY[lightboxIdx] : null;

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
        {/* 1. ART-DIRECTED HERO — Split editorial on mobile/tablet, full-bleed on desktop */}
        <section className="relative pt-[68px] lg:pt-0 lg:flex lg:min-h-[86vh] lg:w-full lg:items-end lg:overflow-hidden lg:bg-forest-deep">
          {/* Unobstructed Courtyard Photo on Mobile/Tablet; Full-bleed Backdrop on Desktop */}
          <div className="relative h-[44svh] min-h-[280px] max-h-[430px] w-full overflow-hidden bg-forest-deep lg:static lg:h-auto lg:min-h-0 lg:max-h-none">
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
              className="hidden lg:block lg:absolute lg:inset-0 lg:bg-gradient-to-t lg:from-forest-deep/88 lg:via-forest-deep/38 lg:to-forest-deep/25"
            />
          </div>

          {/* Calm Ivory Plinth on Mobile/Tablet; Editorial Overlay on Desktop */}
          <div className="border-b border-rule bg-ivory py-9 sm:py-12 lg:relative lg:z-10 lg:w-full lg:border-b-0 lg:bg-transparent lg:pb-20 lg:pt-32">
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
                    "mt-4 max-w-lg text-[15.5px] leading-relaxed text-ink-muted sm:text-[16.5px] lg:mt-5 lg:max-w-xl lg:text-lg lg:text-ivory/88",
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
                  <p className="text-[15px] leading-relaxed text-ink-muted md:col-span-5">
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

        {/* 5. THREE QUIET PLATES (Campus & Gallery) */}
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

            <div className="grid gap-5 md:grid-cols-12">
              {HOME_GALLERY.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`View photo: ${item.title}`}
                  className={cn(
                    "group relative overflow-hidden bg-ivory-muted cursor-pointer",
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
                </button>
              ))}
            </div>
          </Container>
        </section>

        {/* 6. NEWS & UPCOMING DATES */}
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
                  {NEWS_ARTICLES.slice(0, 3).map((article) => (
                    <Link
                      key={article.slug}
                      href={`/news/${article.slug}`}
                      className="group block py-5 first:pt-0"
                    >
                      <p className="text-xs text-ink-subtle">{article.displayDate}</p>
                      <h3 className="font-display mt-1 text-2xl leading-snug text-forest transition-colors group-hover:text-terracotta-text">
                        {article.title}
                      </h3>
                    </Link>
                  ))}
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
                  {SCHOOL_EVENTS.slice(0, 3).map((evt) => (
                    <Link
                      key={evt.id}
                      href="/events"
                      className="group flex items-baseline gap-5 py-5 first:pt-0"
                    >
                      <span className="w-14 shrink-0 font-display text-2xl tabular-nums text-terracotta-text">
                        {evt.day}{" "}
                        <span className="font-sans text-[10px] font-semibold tracking-[0.14em] uppercase">
                          {evt.month}
                        </span>
                      </span>
                      <span className="font-display text-xl leading-snug text-forest transition-colors group-hover:text-terracotta-text">
                        {evt.title}
                      </span>
                    </Link>
                  ))}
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
