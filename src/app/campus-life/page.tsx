import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PublicShell } from "@/components/editorial/PublicShell";
import { PageHero } from "@/components/editorial/PageHero";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Campus Life",
  description:
    "Daily rhythm, pastoral care, wholesome dining, and community traditions at The Willowbrook School.",
};

const RHYTHM = [
  { heading: "Morning Arrival & Greeting", body: "Homeroom educators greet every child personally beneath the courtyard arches. Quiet reading benches ease the transition from home to studio." },
  { heading: "Shared Seasonal Table", body: "Mid-morning snacks and primary lunches celebrate seasonal local fruit, warm lentils, and unhurried conversation without screens or rush." },
  { heading: "Pastoral Belonging", body: "Buddy pairings connect Grade 4–5 learners with Seedlings and Sprouts for Friday picture-book reading and courtyard gardening." },
  { heading: "Screen-Light Childhood", body: "Technology enters Upper Primary gently as a purposeful tool for logic and archival research — never replacing hands, books, or nature." },
];

export default function CampusLifePage() {
  return (
    <PublicShell>
      <PageHero
        tone="forest"
        eyebrow="Campus Life"
        title="An ordinary day, held with extraordinary care."
        description="From courtyard welcomes to acoustic chimes, campus life balances joyful freedom with calm institutional rhythm."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Campus Life" }]}
      />

      <section className="border-b border-rule py-20 lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="relative aspect-[16/10] bg-ivory-muted lg:col-span-7">
              <Image
                src="/images/garden-inquiry.jpg"
                alt="Students spending time inside the shaded botanical courtyard"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-6 lg:col-span-5 lg:pl-6">
              <Eyebrow tone="accent">Daily Culture</Eyebrow>
              <h2 className="type-h2 text-forest">
                Where children feel unhurried enough to be themselves.
              </h2>
              <p className="type-body text-ink-muted">
                We believe warmth and high standards reinforce each other. When
                a seven-year-old knows every corridor is safe, calm, and
                predictable, their mind opens freely to complex books and bold
                questions.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <ButtonLink href="/facilities" variant="primary">
                  Explore Facilities <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/activities" variant="secondary">
                  Activities
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-24">
        <Container>
          <div className="grid border-t border-l border-rule md:grid-cols-2">
            {RHYTHM.map((item, i) => (
              <div key={item.heading} className="border-r border-b border-rule bg-ivory-warm p-8 lg:p-11">
                <span className="type-eyebrow tabular-nums text-terracotta-text">
                  0{i + 1}
                </span>
                <h3 className="font-display mt-3 text-2xl text-forest">
                  {item.heading}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </PublicShell>
  );
}
