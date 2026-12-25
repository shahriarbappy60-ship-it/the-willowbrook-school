import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { PublicShell } from "@/components/editorial/PublicShell";
import { PageHero } from "@/components/editorial/PageHero";
import {
  ButtonLink,
  Container,
  Eyebrow,
  HairlineRule,
  SectionHeader,
} from "@/components/ui";
import { CLASS_PROGRAMS, SCHOOL } from "@/data/school";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Admission timeline, entry requirements, documents, and morning courtyard visits for The Willowbrook School.",
};

const REQUIREMENTS = [
  "Child's birth certificate (copy for verification)",
  "One recent passport-sized colour photograph",
  "Current immunization & basic medical note",
  "Guardian government ID (NID or passport copy)",
  "Latest school report card (Grades 1–5 applicants, where applicable)",
];

const STEPS = [
  { step: "01", title: "Arrange a Visit", desc: "Walk the courtyard on a calm Tuesday or Thursday morning and speak with educators." },
  { step: "02", title: "Complete Application", desc: "Submit our 8-step online form with required student and guardian documentation." },
  { step: "03", title: "Careful Review", desc: "Our Admissions team reviews documents and may request additional context if helpful." },
  { step: "04", title: "Family Conversation", desc: "An unhurried meeting and playful observation morning — never punitive entrance exams." },
  { step: "05", title: "Formal Decision", desc: "Written approval, waitlist, or feedback shared privately with families." },
];

export default function AdmissionsPage() {
  return (
    <PublicShell>
      <PageHero
        tone="sage"
        eyebrow={`Admissions · ${SCHOOL.activeSession}`}
        title="Welcoming families thoughtfully."
        description="Submission places your child in our review queue — admission is never automatic and always follows warm dialogue."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Admissions" }]}
        action={
          <ButtonLink href="/admissions/apply" variant="primary" size="md">
            Start Application <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        }
      />

      {/* Five-step process */}
      <section className="border-b border-rule py-20 lg:py-28">
        <Container>
          <SectionHeader
            eyebrow="The Process"
            title="Five calm steps from first question to welcome."
            className="mb-12"
          />
          <div className="grid border-t border-l border-rule md:grid-cols-5">
            {STEPS.map((s) => (
              <div key={s.step} className="border-r border-b border-rule bg-ivory-warm p-6">
                <span className="type-eyebrow tabular-nums text-terracotta-text">
                  Step {s.step}
                </span>
                <h3 className="font-display mt-3 text-xl text-forest">{s.title}</h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink-muted">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Required Documents + Tuition Guidance */}
      <section className="border-b border-rule bg-ivory-muted/50 py-20 lg:py-24">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow tone="accent" className="mb-4">
                Required Documents
              </Eyebrow>
              <h2 className="type-h2 text-forest">
                What to prepare before applying.
              </h2>
              <ul className="mt-7 space-y-3.5">
                {REQUIREMENTS.map((req) => (
                  <li key={req} className="flex items-start gap-3 text-[14.5px] text-ink-muted">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-terracotta-text" aria-hidden="true" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ButtonLink href="/admissions/apply" variant="primary">
                  Open 8-Step Application
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Eyebrow tone="accent" className="mb-4">
                Annual Tuition Ledger (Fictional Demo)
              </Eyebrow>
              <div className="divide-y divide-rule border-t border-b border-rule bg-ivory-warm">
                {CLASS_PROGRAMS.map((c) => (
                  <div
                    key={c.slug}
                    className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 text-sm"
                  >
                    <div>
                      <span className="font-display text-lg text-forest">{c.title}</span>
                      <span className="ml-2.5 text-xs text-ink-subtle">{c.ageRange}</span>
                    </div>
                    <span className="tabular-nums font-medium text-forest">
                      {c.tuitionAnnualDemo}
                    </span>
                  </div>
                ))}
              </div>
              <HairlineRule className="my-5" />
              <p className="text-xs leading-relaxed text-ink-subtle">
                All tuition figures above are invented demo data for portfolio
                presentation and do not represent verified institutional fees.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </PublicShell>
  );
}
