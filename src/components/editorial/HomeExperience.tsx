"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Calendar, Clock, MapPin } from "lucide-react";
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
import {
  CLASS_PROGRAMS,
  FACULTY,
  GALLERY_ITEMS,
  NEWS_ARTICLES,
  PHILOSOPHY_PILLARS,
  SCHOOL,
  SCHOOL_EVENTS,
  TESTIMONIALS,
  WHY_WILLOWBROOK,
  type GalleryItem,
} from "@/data/school";
import { cn } from "@/lib/cn";
import { EASE_EDITORIAL } from "@/lib/motion";

const STAGE_TABS = [
  { id: "Early Years", label: "Early Years", count: 2 },
  { id: "Lower Primary", label: "Lower Primary", count: 3 },
  { id: "Upper Primary", label: "Upper Primary", count: 2 },
];

export function HomeExperience() {
  const [stage, setStage] = useState("Early Years");
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const visiblePrograms = CLASS_PROGRAMS.filter((c) => c.stage === stage);
  const leadProgram = visiblePrograms[0] ?? CLASS_PROGRAMS[0];
  const featuredNews = NEWS_ARTICLES.find((a) => a.featured) ?? NEWS_ARTICLES[0];
  const briefNews = NEWS_ARTICLES.filter((a) => a.slug !== featuredNews.slug).slice(0, 3);
  const currentQuote = TESTIMONIALS[activeTestimonial] ?? TESTIMONIALS[0];

  return (
    <div className="min-h-screen bg-ivory">
      <SiteHeader overlayHero />

      <main id="main-content">
        {/* 1 & 2. CINEMATIC EDITORIAL HERO */}
        <section className="relative flex min-h-[92vh] w-full items-end overflow-hidden bg-forest-deep">
          <Image
            src="/images/hero-courtyard.jpg"
            alt="Sunlit arched courtyard of The Willowbrook School shaded by a mature weeping willow tree"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Controlled architectural gradient scrim for effortless text legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-forest-deep/88 via-forest-deep/42 to-forest-deep/35"
          />

          <Container className="relative z-10 pb-14 pt-36 sm:pb-16 lg:pb-20">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
                >
                  <Eyebrow tone="light" className="mb-5">
                    Independent Primary School · Early Years to Grade 5
                  </Eyebrow>
                </motion.div>
                <motion.h1
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.08, ease: EASE_EDITORIAL }}
                  className="type-hero text-ivory"
                >
                  A place to grow,{" "}
                  <em className="italic font-light text-sage">wonder</em> and
                  become.
                </motion.h1>
                <motion.p
                  lang="bn"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.16, ease: EASE_EDITORIAL }}
                  className="font-bengali-serif mt-5 text-lg text-ivory/85 sm:text-xl"
                >
                  {SCHOOL.bengaliTagline}
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: EASE_EDITORIAL }}
                className="flex flex-col items-start gap-5 border-t border-ivory/20 pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-9"
              >
                <p className="text-[14.5px] leading-relaxed text-ivory/85 max-w-sm">
                  Now welcoming morning visit enquiries and applications for the{" "}
                  <strong className="font-medium text-ivory">
                    {SCHOOL.activeSession}
                  </strong>{" "}
                  academic session.
                </p>
                <div className="flex flex-wrap items-center gap-3.5">
                  <ButtonLink
                    href="/admissions/apply"
                    size="md"
                    className="border-ivory bg-ivory text-forest hover:bg-sage hover:border-sage"
                  >
                    Apply for {SCHOOL.activeSession}
                  </ButtonLink>
                  <ButtonLink href="/admissions" variant="outlineDark" size="md">
                    Arrange a Visit
                  </ButtonLink>
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* 3. SCHOOL INTRODUCTION + STAT LEDGER */}
        <section className="border-b border-rule py-20 lg:py-32">
          <Container>
            <div className="grid gap-12 lg:grid-cols-12">
              <Reveal className="lg:col-span-4">
                <Eyebrow tone="accent">The School</Eyebrow>
                <p className="mt-4 text-[13px] text-ink-subtle">
                  Est. {SCHOOL.founded} · {SCHOOL.agesRange}
                </p>
              </Reveal>
              <Reveal delay={0.08} className="lg:col-span-8">
                <h2 className="type-display text-forest max-w-3xl">
                  Education shaped around{" "}
                  <em className="italic font-light text-terracotta-text">
                    quiet attention
                  </em>
                  , natural light, and joyful scholarship.
                </h2>
                <p className="type-lead mt-7 max-w-2xl text-ink-muted">
                  Tucked behind arched limewash walls on Banyan Walk, The
                  Willowbrook School serves 260 primary learners from Seedlings
                  through Grade 5. We unite international inquiry-led pedagogy
                  with deep respect for Bengali literature, craft, and the
                  living natural world.
                </p>
                <div className="mt-8">
                  <ButtonLink href="/about" variant="link">
                    Discover our story <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </div>
              </Reveal>
            </div>

            <RuleDraw className="my-14 lg:my-20" />

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {SCHOOL.stats.map((stat, idx) => (
                <Reveal key={stat.label} delay={idx * 0.06}>
                  <div className="border-l border-rule-strong pl-5">
                    <p className="font-display text-5xl leading-none tracking-[-0.02em] text-forest tabular-nums lg:text-[3.4rem]">
                      {stat.value}
                    </p>
                    <p className="mt-3 text-[14.5px] font-medium text-forest">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-xs text-ink-subtle">{stat.note}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* 4. EDUCATIONAL PHILOSOPHY (Soft Sage Tonal Band) */}
        <section className="border-b border-rule bg-sage py-20 lg:py-28">
          <Container>
            <SectionHeader
              eyebrow="Our Philosophy"
              title="Four quiet convictions guide every classroom hour."
              description="Rather than hurrying childhood toward early standardization, we cultivate thinkers who observe carefully, read deeply, and act kindly."
              action={
                <ButtonLink href="/philosophy" variant="link">
                  Read full philosophy <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              }
              className="mb-14 [&_span.text-terracotta-text]:text-forest"
            />
            <div className="grid gap-x-10 gap-y-12 border-t border-forest/20 pt-12 md:grid-cols-2 lg:grid-cols-4">
              {PHILOSOPHY_PILLARS.map((pillar, i) => (
                <Reveal key={pillar.numeral} delay={i * 0.07}>
                  <span className="type-eyebrow tabular-nums text-forest/85">
                    {pillar.numeral}
                  </span>
                  <h3 className="font-display mt-3 text-2xl text-forest">
                    {pillar.title}
                  </h3>
                  <p
                    lang="bn"
                    className="font-bengali-serif mt-1 text-sm text-forest/85"
                  >
                    {pillar.bengali}
                  </p>
                  <p className="mt-4 text-[14.5px] leading-relaxed text-forest/90">
                    {pillar.description}
                  </p>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* 5. ACADEMIC PROGRAMS (Interactive Stage Switcher) */}
        <section className="border-b border-rule py-20 lg:py-32">
          <Container>
            <SectionHeader
              eyebrow="Academics"
              title="A thoughtful progression from first stories to capstone inquiry."
              action={
                <ButtonLink href="/academics" variant="secondary" size="sm">
                  View All 7 Classes
                </ButtonLink>
              }
              className="mb-10"
            />

            <Tabs
              tabs={STAGE_TABS}
              activeId={stage}
              onChange={setStage}
              layoutId="home-stage-tabs"
              ariaLabel="Academic stages"
              className="mb-12"
            />

            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-muted">
                  <Image
                    src={leadProgram.image}
                    alt={leadProgram.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700"
                  />
                </div>
                <p className="type-caption mt-3">
                  {leadProgram.stage} · {leadProgram.sections.join(" · ")}
                </p>
              </div>

              <div className="border-t border-rule lg:col-span-6">
                {visiblePrograms.map((program) => (
                  <Link
                    key={program.slug}
                    href={`/academics/${program.slug}`}
                    className="group block border-b border-rule py-7 transition-colors hover:bg-ivory-warm/80"
                  >
                    <div className="flex items-start justify-between gap-6">
                      <div>
                        <p className="type-eyebrow text-terracotta-text">
                          {program.ageRange} · Max {program.classSize} Learners
                        </p>
                        <h3 className="font-display mt-2 text-3xl text-forest transition-colors group-hover:text-terracotta-text">
                          {program.title}
                        </h3>
                        <p className="mt-2.5 max-w-lg text-[14.5px] leading-relaxed text-ink-muted">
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

        {/* 6. WHY WILLOWBROOK (Disciplined Hairline Matrix) */}
        <section className="border-b border-rule bg-ivory-muted/70 py-20 lg:py-28">
          <Container>
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <Eyebrow tone="accent" className="mb-4">
                  Why Willowbrook
                </Eyebrow>
                <h2 className="type-h2 text-forest">
                  Designed for depth, not spectacle.
                </h2>
                <p className="type-body mt-5 text-ink-muted">
                  Families choose Willowbrook for calm institutional discipline,
                  authentic teacher attention, and a curriculum built to endure
                  well beyond primary school.
                </p>
              </div>
              <div className="grid border-t border-l border-rule bg-ivory-warm sm:grid-cols-2 lg:col-span-8">
                {WHY_WILLOWBROOK.map((item) => (
                  <div
                    key={item.index}
                    className="border-r border-b border-rule p-7 lg:p-10"
                  >
                    <span className="font-display text-2xl italic text-terracotta-text">
                      {item.index}.
                    </span>
                    <h3 className="font-display mt-3 text-[1.4rem] text-forest">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-ink-muted">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* 7. PRINCIPAL'S MESSAGE (Split Editorial Portrait) */}
        <section className="border-b border-rule py-20 lg:py-32">
          <Container>
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <ImageReveal className="lg:col-span-5">
                <div className="relative aspect-[3/4] w-full bg-ivory-muted">
                  <Image
                    src="/images/principal-portrait.jpg"
                    alt="Dr. Nandita Rahman, Principal of The Willowbrook School, standing inside the sunlit arched courtyard colonnade"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top"
                  />
                </div>
              </ImageReveal>

              <Reveal delay={0.1} className="lg:col-span-7 lg:pl-10">
                <Eyebrow tone="accent" className="mb-5">
                  From the Principal
                </Eyebrow>
                <blockquote className="font-display text-3xl leading-[1.22] text-forest sm:text-4xl lg:text-[2.65rem]">
                  “When we slow the pace of childhood just enough to notice a
                  leaf or finish a thought, deep learning follows effortlessly.”
                </blockquote>
                <HairlineRule className="my-8 max-w-md" />
                <p className="type-body max-w-xl text-ink-muted">
                  Every morning at eight o&apos;clock, I stand beneath the
                  courtyard arches to greet children by name. Primary school is
                  not merely preparation for later examinations — it is where a
                  young person discovers whether the world is worthy of their
                  curiosity and whether their voice belongs in it.
                </p>
                <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
                  <div>
                    <p className="font-display text-xl text-forest">
                      Dr. Nandita Rahman
                    </p>
                    <p className="mt-0.5 text-[13px] text-ink-muted">
                      Principal &amp; Founding Educator (Fictional profile)
                    </p>
                  </div>
                  <ButtonLink href="/leadership" variant="link">
                    Meet our leadership <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>

        {/* 8. CAMPUS LIFE (Full-Bleed Deep Forest Band) */}
        <section className="bg-forest py-20 text-ivory lg:py-32">
          <Container>
            <SectionHeader
              tone="light"
              eyebrow="Campus Life"
              title="An unhurried daily rhythm."
              description="No hallway bells, no frantic transitions — just intentional blocks of reading, outdoor inquiry, studio craft, and shared meals."
              action={
                <ButtonLink href="/campus-life" variant="outlineDark" size="sm">
                  Explore Campus Life
                </ButtonLink>
              }
              className="mb-14"
            />
            <div className="grid gap-10 border-t border-rule-dark pt-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest-soft">
                  <Image
                    src="/images/garden-inquiry.jpg"
                    alt="Students and an educator working beside raised terracotta beds in the botanical garden"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="flex flex-col justify-between divide-y divide-rule-dark lg:col-span-5">
                {[
                  { time: "08:00", title: "Courtyard Greeting", desc: "Handshakes at the arch, silent reading, and acoustic chimes." },
                  { time: "09:00", title: "Core Seminars", desc: "Focused English, Bengali, and mathematics studio blocks." },
                  { time: "11:30", title: "Garden & Shared Table", desc: "Seasonal snacks, botanical chores, and unhurried play." },
                  { time: "13:00", title: "Ateliers & Choir", desc: "Ceramics, watercolours, folk rhythm, and curiosity labs." },
                ].map((slot) => (
                  <div key={slot.time} className="grid grid-cols-12 gap-4 py-5 first:pt-0 last:pb-0">
                    <span className="col-span-3 type-eyebrow tabular-nums text-sage/75 pt-1">
                      {slot.time}
                    </span>
                    <div className="col-span-9">
                      <h3 className="font-display text-xl text-ivory">
                        {slot.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-sage/75">
                        {slot.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* 9. LEARNING ENVIRONMENT (Asymmetric Editorial Collage) */}
        <section className="border-b border-rule py-20 lg:py-32">
          <Container>
            <SectionHeader
              eyebrow="Learning Environment"
              title="Architecture as a quiet teacher."
              description="Sunlit limewash rooms, oak shelving, north-facing art studios, and shaded gardens shaped for focus and wonder."
              action={
                <ButtonLink href="/facilities" variant="link">
                  Tour our facilities <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              }
              className="mb-14"
            />
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-ivory-muted">
                  <Image
                    src="/images/classroom-sunlight.jpg"
                    alt="Warm limewash seminar classroom with solid timber desks and natural morning light"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
                <p className="type-caption mt-3">
                  Seminar Classroom · Breathable plaster &amp; solid timber furniture
                </p>
              </div>
              <div className="flex flex-col gap-6 lg:col-span-5">
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-muted">
                    <Image
                      src="/images/library-atelier.jpg"
                      alt="Primary students reading together inside the sunlit oak library"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                  <p className="type-caption mt-2.5">
                    Oak Reading Room · 4,800+ English &amp; Bengali volumes
                  </p>
                </div>
                <div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-ivory-muted">
                    <Image
                      src="/images/art-atelier.jpg"
                      alt="Children working with natural pigments and clay inside the West Atelier"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                  <p className="type-caption mt-2.5">
                    West Atelier · Natural pigments &amp; handbuilding ceramics
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 10. FACULTY INTRODUCTION (Editorial Ledger) */}
        <section className="border-b border-rule bg-ivory-muted/60 py-20 lg:py-28">
          <Container>
            <SectionHeader
              eyebrow="Our Educators"
              title="Scholars, artists, and attentive guides."
              description="Meet a dedicated faculty uniting international pedagogy with practicing writers, ceramicists, and musicians."
              action={
                <ButtonLink href="/faculty" variant="secondary" size="sm">
                  Full Faculty Directory
                </ButtonLink>
              }
              className="mb-12"
            />
            <div className="grid border-t border-rule sm:grid-cols-2 lg:grid-cols-4">
              {FACULTY.slice(0, 4).map((member) => (
                <article
                  key={member.id}
                  className="flex flex-col justify-between border-b border-rule py-8 pr-6 sm:border-r sm:pl-6 sm:first:pl-0 sm:last:border-r-0 lg:first:pl-0"
                >
                  <div>
                    <div className="mb-5 flex h-12 w-12 items-center justify-center border border-forest/25 bg-ivory-warm font-display text-lg text-forest">
                      {member.initials}
                    </div>
                    <p className="type-eyebrow text-terracotta-text">
                      {member.department}
                    </p>
                    <h3 className="font-display mt-2 text-2xl text-forest">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-[13.5px] font-medium text-ink-muted">
                      {member.role}
                    </p>
                  </div>
                  <p className="mt-5 text-[13.5px] leading-relaxed text-ink-subtle">
                    {member.bio}
                  </p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        {/* 11. NEWS & ANNOUNCEMENTS (Magazine Lead + Briefs) */}
        <section className="border-b border-rule py-20 lg:py-32">
          <Container>
            <SectionHeader
              eyebrow="Journal & News"
              title="Notes from the courtyard and studios."
              action={
                <ButtonLink href="/news" variant="link">
                  All articles <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              }
              className="mb-12"
            />
            <div className="grid gap-12 lg:grid-cols-12">
              <article className="group lg:col-span-7">
                <Link href={`/news/${featuredNews.slug}`} className="block">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-ivory-muted">
                    <Image
                      src={featuredNews.image}
                      alt={featuredNews.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-6">
                    <p className="type-eyebrow text-terracotta-text">
                      {featuredNews.category} · {featuredNews.displayDate}
                    </p>
                    <h3 className="font-display mt-3 text-3xl leading-[1.16] text-forest transition-colors group-hover:text-terracotta-text lg:text-4xl">
                      {featuredNews.title}
                    </h3>
                    <p className="type-body mt-4 max-w-2xl text-ink-muted">
                      {featuredNews.excerpt}
                    </p>
                  </div>
                </Link>
              </article>

              <div className="flex flex-col divide-y divide-rule border-t border-rule lg:col-span-5">
                {briefNews.map((article) => (
                  <article key={article.slug} className="group py-6">
                    <Link href={`/news/${article.slug}`} className="block">
                      <p className="type-eyebrow text-ink-subtle">
                        {article.category} · {article.displayDate}
                      </p>
                      <h3 className="font-display mt-2 text-2xl leading-snug text-forest transition-colors group-hover:text-terracotta-text">
                        {article.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {article.excerpt}
                      </p>
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* 12. UPCOMING EVENTS (Museum-style Calendar Ledger) */}
        <section className="border-b border-rule bg-ivory-warm py-20 lg:py-28">
          <Container>
            <SectionHeader
              eyebrow="Calendar"
              title="Upcoming gatherings & open mornings."
              action={
                <ButtonLink href="/events" variant="secondary" size="sm">
                  Full Events Calendar
                </ButtonLink>
              }
              className="mb-12"
            />
            <div className="divide-y divide-rule border-t border-b border-rule">
              {SCHOOL_EVENTS.slice(0, 4).map((evt) => (
                <div
                  key={evt.id}
                  className="grid gap-5 py-6 md:grid-cols-12 md:items-center"
                >
                  <div className="flex items-baseline gap-2.5 md:col-span-2">
                    <span className="font-display text-4xl leading-none text-forest tabular-nums">
                      {evt.day}
                    </span>
                    <span className="type-eyebrow text-terracotta-text">
                      {evt.month}
                    </span>
                  </div>
                  <div className="md:col-span-6">
                    <p className="type-eyebrow text-ink-subtle">{evt.category}</p>
                    <h3 className="font-display mt-1 text-2xl text-forest">
                      {evt.title}
                    </h3>
                  </div>
                  <div className="space-y-1 text-[13.5px] text-ink-muted md:col-span-3">
                    <p className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 text-ink-subtle" aria-hidden="true" />
                      <span className="tabular-nums">{evt.time}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-ink-subtle" aria-hidden="true" />
                      <span>{evt.location}</span>
                    </p>
                  </div>
                  <div className="md:col-span-1 md:text-right">
                    <Link
                      href="/events"
                      aria-label={`View details for ${evt.title}`}
                      className="inline-flex h-10 w-10 items-center justify-center border border-rule text-forest transition-colors hover:border-forest hover:bg-forest hover:text-ivory"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* 13. ADMISSIONS FEATURE */}
        <section className="border-b border-rule py-20 lg:py-32">
          <Container>
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <Eyebrow tone="accent" className="mb-4">
                  Admissions · {SCHOOL.activeSession}
                </Eyebrow>
                <h2 className="type-display text-forest">
                  Begin a conversation with our school.
                </h2>
                <p className="type-lead mt-6 text-ink-muted max-w-xl">
                  We admit families through warmth and careful dialogue rather
                  than hurried entrance testing. Morning walks are held weekly
                  by appointment.
                </p>
                <div className="mt-8 flex flex-wrap gap-3.5">
                  <ButtonLink href="/admissions/apply" variant="primary" size="lg">
                    Start Application
                  </ButtonLink>
                  <ButtonLink href="/admissions" variant="secondary" size="lg">
                    Review Requirements
                  </ButtonLink>
                </div>
              </div>

              <div className="grid border-t border-l border-rule sm:grid-cols-2 lg:col-span-6">
                {[
                  { step: "01", title: "Enquire & Visit", desc: "Join a calm morning courtyard walk and meet educators." },
                  { step: "02", title: "Apply Online", desc: "Complete our 8-step application with required records." },
                  { step: "03", title: "Family Conversation", desc: "An unhurried dialogue and playful observation morning." },
                  { step: "04", title: "Offer & Welcome", desc: "Formal review decision shared privately with parents." },
                ].map((s) => (
                  <div
                    key={s.step}
                    className="border-r border-b border-rule bg-ivory-warm p-7"
                  >
                    <span className="type-eyebrow tabular-nums text-terracotta-text">
                      Step {s.step}
                    </span>
                    <h3 className="font-display mt-2.5 text-2xl text-forest">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* 14. PARENT TESTIMONIALS (Calm Interactive Selector) */}
        <section className="border-b border-rule bg-sage-soft py-20 lg:py-28">
          <Container className="max-w-4xl text-center">
            <div className="mb-6 flex justify-center">
              <Eyebrow tone="muted">Parent Reflections (Fictional)</Eyebrow>
            </div>
            <blockquote className="font-display text-2xl leading-[1.35] text-forest sm:text-3xl lg:text-[2.2rem]">
              “{currentQuote.quote}”
            </blockquote>
            <p className="mt-7 font-medium text-forest">{currentQuote.author}</p>
            <p className="mt-1 text-xs text-ink-muted">{currentQuote.relation}</p>

            <div
              role="tablist"
              aria-label="Select parent reflection"
              className="mt-9 flex justify-center gap-3"
            >
              {TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.id}
                  role="tab"
                  type="button"
                  aria-selected={idx === activeTestimonial}
                  aria-label={`Reflection from ${t.author}`}
                  onClick={() => setActiveTestimonial(idx)}
                  className={cn(
                    "h-1.5 transition-all cursor-pointer",
                    idx === activeTestimonial
                      ? "w-10 bg-forest"
                      : "w-5 bg-forest/25 hover:bg-forest/50"
                  )}
                />
              ))}
            </div>
          </Container>
        </section>

        {/* 15. PHOTO GALLERY (Asymmetric Mosaic + Lightbox) */}
        <section className="border-b border-rule py-20 lg:py-32">
          <Container>
            <SectionHeader
              eyebrow="Gallery"
              title="Moments across the courtyard."
              action={
                <ButtonLink href="/gallery" variant="link">
                  Open full gallery <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              }
              className="mb-12"
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
              {GALLERY_ITEMS.slice(0, 4).map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className={cn(
                    "group relative overflow-hidden bg-ivory-muted text-left cursor-pointer",
                    idx === 0 && "aspect-[16/10] lg:col-span-7",
                    idx === 1 && "aspect-[4/3] lg:col-span-5 lg:aspect-auto",
                    idx === 2 && "aspect-[4/3] lg:col-span-5",
                    idx === 3 && "aspect-[16/10] lg:col-span-7"
                  )}
                >
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-deep/75 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="type-eyebrow block text-sage">{item.album}</span>
                    <span className="font-display mt-1 block text-lg text-ivory">
                      {item.title}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </Container>
        </section>

        {/* 16. CONTACT CTA */}
        <section className="py-24 lg:py-32">
          <Container className="max-w-3xl text-center">
            <div className="mb-5 flex justify-center">
              <Eyebrow tone="accent">Visit Willowbrook</Eyebrow>
            </div>
            <h2 className="type-display text-forest">
              Walk the courtyard with us on a quiet morning.
            </h2>
            <p className="type-lead mt-6 text-ink-muted">
              Nothing replaces stepping inside a sunlit classroom and hearing
              the calm hum of primary curiosity firsthand.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <ButtonLink href="/contact" variant="primary" size="lg">
                <Calendar className="h-4 w-4" aria-hidden="true" /> Book a Visit
              </ButtonLink>
              <ButtonLink href="/admissions/apply" variant="secondary" size="lg">
                Apply Online
              </ButtonLink>
            </div>
          </Container>
        </section>
      </main>

      <SiteFooter />

      {/* Accessible Gallery Lightbox */}
      <Dialog
        open={Boolean(lightboxItem)}
        onClose={() => setLightboxItem(null)}
        title={lightboxItem?.title ?? ""}
        description={lightboxItem?.caption}
        maxWidthClass="max-w-3xl"
      >
        {lightboxItem && (
          <div className="relative aspect-[16/10] w-full bg-ivory-muted">
            <Image
              src={lightboxItem.image}
              alt={lightboxItem.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 720px"
              className="object-cover"
            />
          </div>
        )}
      </Dialog>
    </div>
  );
}
