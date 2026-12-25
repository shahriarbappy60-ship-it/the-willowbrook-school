import type { Metadata } from "next";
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
import { SCHOOL } from "@/data/school";

export const metadata: Metadata = {
  title: "About the School",
  description:
    "History, mission, vision, and quiet architectural heritage of The Willowbrook School (fictional concept).",
};

const MILESTONES = [
  { year: "2008", title: "Founding Courtyard", desc: "Opened with 34 learners in Seedlings, Sprouts, and Grade 1 beneath a single restored banyan-lined bungalow." },
  { year: "2012", title: "The Oak Reading Room", desc: "Completed our dedicated bilingual library housing English and Bengali children's literature under north-facing arches." },
  { year: "2017", title: "Retiring the School Bell", desc: "Adopted greeting rituals and soft acoustic chimes to nurture calmer transitions throughout the morning." },
  { year: "2021", title: "West Ceramics Atelier", desc: "Launched natural-pigment painting and terracotta handbuilding studios led by practicing South Asian artists." },
  { year: "2026", title: "Digital Family Ecosystem", desc: "Introduced our calm parent, teacher, and admissions platform without noisy social feeds." },
];

export default function AboutPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="About the School"
        title={
          <>
            Quietly built for{" "}
            <em className="italic font-light text-terracotta-text">lasting</em>{" "}
            curiosity.
          </>
        }
        bengaliEcho="২০০৮ সাল থেকে শান্ত, অনুসন্ধানমুখী প্রাথমিক শিক্ষার যাত্রা।"
        description="An independent primary school rooted in warmth, bilingual literary heritage, and unhurried architectural learning spaces."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      {/* Editorial Opening */}
      <section className="border-b border-rule py-20 lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="relative aspect-[16/11] bg-ivory-muted lg:col-span-7">
              <Image
                src="/images/hero-courtyard.jpg"
                alt="The Willowbrook School central courtyard shaded by a willow tree"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-6 lg:col-span-5 lg:pl-6">
              <Eyebrow tone="accent">Our Founding Story</Eyebrow>
              <h2 className="type-h2 text-forest">
                A sanctuary where childhood and scholarship walk together.
              </h2>
              <p className="type-body text-ink-muted">
                Founded in {SCHOOL.founded} as a fictional independent primary
                community on Banyan Walk, Willowbrook was conceived as a gentle
                counterpoint to hurried, test-heavy schooling. Our founders
                believed young learners thrive when classrooms feel calm,
                sunlit, and deeply human.
              </p>
              <p className="type-body text-ink-muted">
                Today, 260 learners across two sections per grade share daily
                reading circles, botanical garden stewardship, choral music, and
                thoughtful bilingual instruction.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="border-b border-rule bg-sage-soft py-20 lg:py-24">
        <Container>
          <div className="grid gap-12 md:grid-cols-2">
            <div className="border-t border-forest/25 pt-6">
              <Eyebrow>Mission</Eyebrow>
              <p className="font-display mt-4 text-3xl leading-[1.2] text-forest">
                To nurture observant readers, fearless questioners, and kind
                citizens through inquiry-led primary education.
              </p>
            </div>
            <div className="border-t border-forest/25 pt-6">
              <Eyebrow>Vision</Eyebrow>
              <p className="font-display mt-4 text-3xl leading-[1.2] text-forest">
                To stand as an enduring model of calm, bilingual, architecturally
                humane schooling in South Asia and beyond.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* History Timeline */}
      <section className="border-b border-rule py-20 lg:py-28">
        <Container>
          <SectionHeader
            eyebrow="Chronicle (Fictional)"
            title="Milestones along Banyan Walk."
            className="mb-12"
          />
          <div className="divide-y divide-rule border-t border-b border-rule">
            {MILESTONES.map((m) => (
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
            <p className="type-body text-ink-muted">
              Continue exploring our pedagogy and educators.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <ButtonLink href="/philosophy" variant="primary">
                Our Philosophy <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/leadership" variant="secondary">
                Leadership
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </PublicShell>
  );
}
