import type { Metadata } from "next";
import { PublicShell } from "@/components/editorial/PublicShell";
import { PageHero } from "@/components/editorial/PageHero";
import { Container, HairlineRule } from "@/components/ui";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Sample fictional terms and conditions for The Willowbrook School platform.",
};

const TERMS = [
  {
    title: "1. Demonstration Concept",
    body: "All content, class descriptions, fictional faculty profiles, tuition figures, events, and school statistics are invented solely for software architecture and design demonstration.",
  },
  {
    title: "2. Admission Applications",
    body: "Submitting an online admission form records interest for institutional review and never constitutes automatic enrollment or placement confirmation.",
  },
  {
    title: "3. Portal Access & Conduct",
    body: "Authenticated Teacher, Parent, and Administrator accounts are restricted to authorized school scopes. Sharing credentials or attempting unauthorized cross-family record access is strictly prohibited.",
  },
  {
    title: "4. Academic Results",
    body: "Assessment marks remain confidential drafts until formally approved and published by authorized academic leadership.",
  },
];

export default function TermsPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="Legal · Sample Terms"
        title="Terms & Conditions"
        description="Illustrative terms governing use of this fictional school ecosystem."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]}
      />
      <section className="py-16 lg:py-24">
        <Container className="max-w-3xl space-y-10">
          {TERMS.map((t) => (
            <div key={t.title} className="space-y-3">
              <h2 className="type-h3 text-forest">{t.title}</h2>
              <p className="type-body text-ink-muted">{t.body}</p>
              <HairlineRule className="pt-4" />
            </div>
          ))}
        </Container>
      </section>
    </PublicShell>
  );
}
