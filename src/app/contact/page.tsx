import type { Metadata } from "next";
import { PublicShell } from "@/components/editorial/PublicShell";
import { PageHero } from "@/components/editorial/PageHero";
import { ContactClient } from "@/components/editorial/ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Arrange a morning campus walk or send an enquiry to The Willowbrook School (fictional contact details).",
};

export default function ContactPage() {
  return (
    <PublicShell>
      <PageHero
        size="compact"
        eyebrow="Contact"
        title="We would be glad to welcome you."
        description="Write to our admissions office or request an unhurried morning walk through the courtyard."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />
      <ContactClient />
    </PublicShell>
  );
}
