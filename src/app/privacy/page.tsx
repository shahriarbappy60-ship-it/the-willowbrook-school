import type { Metadata } from "next";
import { PublicShell } from "@/components/editorial/PublicShell";
import { PageHero } from "@/components/editorial/PageHero";
import { Container, HairlineRule } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Sample fictional privacy policy for The Willowbrook School digital ecosystem.",
};

const SECTIONS = [
  {
    title: "1. Fictional Demo Scope",
    body: "The Willowbrook School is a fictional portfolio concept. Do not enter real sensitive child records, government IDs, or financial details into demo forms.",
  },
  {
    title: "2. Student Data Protection Principles",
    body: "In the production architecture design, student profiles, attendance logs, admission documents, and unpublished academic results are strictly protected behind authenticated server-side role-based access control and are never exposed publicly.",
  },
  {
    title: "3. Admission Document Storage",
    body: "Uploaded documents (birth certificates, photographs, reports) are validated by file signature, stored outside public web directories, and served solely via authorized download handlers.",
  },
  {
    title: "4. Sessions & Audit Trails",
    body: "Authenticated sessions rely on opaque, hashed tokens inside HttpOnly cookies. Security-relevant actions such as admission reviews, result publications, and role updates are recorded in immutable audit logs.",
  },
];

export default function PrivacyPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="Legal · Sample Policy"
        title="Privacy Policy"
        description="Sample fictional privacy framework outlining our data-protection architecture. Effective for concept demo — December 2026."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />
      <section className="py-16 lg:py-24">
        <Container className="max-w-3xl space-y-10">
          {SECTIONS.map((sec) => (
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
