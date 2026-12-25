import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PublicShell } from "@/components/editorial/PublicShell";
import { PageHero } from "@/components/editorial/PageHero";
import { ButtonLink, Container, Eyebrow, SectionHeader } from "@/components/ui";
import { PHILOSOPHY_PILLARS } from "@/data/school";

export const metadata: Metadata = {
  title: "Our Philosophy",
  description:
    "How inquiry-led learning, bilingual dignity, and calm environments shape childhood at The Willowbrook School.",
};

export default function PhilosophyPage() {
  return (
    <PublicShell>
      <PageHero
        tone="sage"
        eyebrow="Our Philosophy"
        title={
          <>
            Slow down the morning,{" "}
            <em className="italic font-light">deepen</em> the mind.
          </>
        }
        bengaliEcho="শিশুর কৌতূহলই তার প্রথম পাঠশালা।"
        description="Four foundational principles inform every lesson plan, material shelf, conversation, and courtyard rhythm."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Our Philosophy" },
        ]}
      />

      <section className="border-b border-rule py-20 lg:py-28">
        <Container>
          <div className="space-y-0 divide-y divide-rule border-t border-b border-rule">
            {PHILOSOPHY_PILLARS.map((pillar) => (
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
                  <p
                    lang="bn"
                    className="font-bengali-serif mt-2 text-lg text-ink-muted"
                  >
                    {pillar.bengali}
                  </p>
                </div>
                <div className="lg:col-span-6">
                  <p className="type-lead text-ink-muted">
                    {pillar.description}
                  </p>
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
              <Eyebrow tone="accent">The Environment as Third Teacher</Eyebrow>
              <h2 className="type-display text-forest">
                Natural light, honest materials, uncrowded walls.
              </h2>
              <p className="type-body text-ink-muted">
                Visual calm supports sustained concentration. Rather than
                saturated laminated posters, Willowbrook classrooms feature
                limewash walls, living plants, timber worktables, and curated
                shelves displaying the children&apos;s own evolving work.
              </p>
              <ButtonLink href="/academics" variant="primary">
                Explore Academics <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
            eyebrow="Assessment Ethos"
            title="Feedback that guides, never labels."
            description="In Early Years and Lower Primary, narrative portfolios capture growth in reasoning, craft, and social care. Formal term evaluations in Upper Primary remain private inside our Parent Portal until formally approved by academic leadership."
            align="stack"
            action={
              <ButtonLink href="/admissions" variant="secondary">
                Visit &amp; Experience a Morning
              </ButtonLink>
            }
          />
        </Container>
      </section>
    </PublicShell>
  );
}
