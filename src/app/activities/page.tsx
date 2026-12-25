import type { Metadata } from "next";
import { PublicShell } from "@/components/editorial/PublicShell";
import { PageHero } from "@/components/editorial/PageHero";
import { ButtonLink, Container, EditorialTag } from "@/components/ui";
import { STUDENT_ACTIVITIES } from "@/data/school";

export const metadata: Metadata = {
  title: "Student Activities",
  description:
    "Choir, botanical sketching, ceramics, theatre, naturalists club, and courtyard athletics.",
};

export default function ActivitiesPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="Student Activities"
        title="Craft, voice, and stewardship beyond core hours."
        description="Afternoon studio guilds invite learners to pursue music, ceramics, illustration, nature study, and movement without competitive pressure."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Campus Life", href: "/campus-life" },
          { label: "Activities" },
        ]}
      />

      <section className="py-16 lg:py-24">
        <Container>
          <div className="divide-y divide-rule border-t border-b border-rule">
            {STUDENT_ACTIVITIES.map((act, idx) => (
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
            <p className="text-sm text-ink-muted">
              Club enrolment opens each term inside the Parent Portal.
            </p>
            <ButtonLink href="/contact" variant="secondary">
              Ask About Studio Guilds
            </ButtonLink>
          </div>
        </Container>
      </section>
    </PublicShell>
  );
}
