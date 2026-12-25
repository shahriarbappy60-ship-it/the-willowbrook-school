import type { Metadata } from "next";
import Image from "next/image";
import { PublicShell } from "@/components/editorial/PublicShell";
import { PageHero } from "@/components/editorial/PageHero";
import { Container, Eyebrow } from "@/components/ui";
import { FACILITIES } from "@/data/school";

export const metadata: Metadata = {
  title: "Facilities",
  description:
    "Explore the courtyard, Oak Reading Room, West Art Atelier, botanical teaching gardens, and seminar classrooms.",
};

export default function FacilitiesPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="Facilities"
        title="Spaces shaped by light, timber, and quiet."
        description="Every architectural corner along Banyan Walk serves concentration, outdoor discovery, and humane primary living."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Campus Life", href: "/campus-life" },
          { label: "Facilities" },
        ]}
      />

      <section className="py-16 lg:py-24">
        <Container>
          <div className="space-y-20">
            {FACILITIES.map((facility, idx) => (
              <article
                key={facility.title}
                className="grid gap-10 border-t border-rule pt-12 lg:grid-cols-12 lg:items-center"
              >
                <div
                  className={`relative aspect-[16/10] bg-ivory-muted lg:col-span-7 ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={facility.image}
                    alt={facility.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
                <div
                  className={`space-y-4 lg:col-span-5 ${
                    idx % 2 === 1 ? "lg:order-1 lg:pr-8" : "lg:pl-8"
                  }`}
                >
                  <Eyebrow tone="accent">{facility.category}</Eyebrow>
                  <h2 className="type-h2 text-forest">{facility.title}</h2>
                  <p className="type-body text-ink-muted">
                    {facility.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </PublicShell>
  );
}
