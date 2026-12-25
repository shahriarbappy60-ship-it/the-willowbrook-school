import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PublicShell } from "@/components/editorial/PublicShell";
import { PageHero } from "@/components/editorial/PageHero";
import { ButtonLink, Container, Eyebrow, HairlineRule } from "@/components/ui";
import { FACULTY } from "@/data/school";

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "Principal's message and senior leadership team guiding The Willowbrook School (fictional profiles).",
};

export default function LeadershipPage() {
  const principal = FACULTY[0];
  const seniorTeam = FACULTY.slice(1, 4);

  return (
    <PublicShell>
      <PageHero
        eyebrow="Leadership"
        title="Stewardship rooted in listening."
        description="Meet the fictional senior educators guiding curriculum integrity, Early Years inquiry, and bilingual care."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Leadership" },
        ]}
      />

      <section className="border-b border-rule py-20 lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="relative aspect-[3/4] bg-ivory-muted lg:col-span-5">
              <Image
                src="/images/principal-portrait.jpg"
                alt="Portrait of Dr. Nandita Rahman, Principal"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top"
              />
            </div>
            <div className="space-y-6 lg:col-span-7 lg:pl-8">
              <Eyebrow tone="accent">Principal&apos;s Letter</Eyebrow>
              <h2 className="type-display text-forest">{principal.name}</h2>
              <p className="text-sm font-medium text-ink-muted">
                {principal.role} · {principal.credentials}
              </p>
              <HairlineRule />
              <div className="space-y-5 type-body max-w-2xl text-ink-muted">
                <p>
                  Dear Families,
                </p>
                <p>
                  When people first step off Banyan Walk into our courtyard,
                  they often remark on the quiet. Not the hush of strict silence,
                  but the steady hum of children genuinely absorbed — sorting
                  river pebbles, sounding out a Bengali poem, or measuring the
                  shadow of the willow at ten o&apos;clock.
                </p>
                <p>
                  Primary education is the foundation upon which every later
                  intellectual habit rests. At Willowbrook, we resist the rush
                  to turn six-year-olds into anxious performers. Instead, we
                  commit deeply to strong literacy, fluent mathematical
                  reasoning, moral kindness, and unhurried craft.
                </p>
                <p>
                  I warmly invite you to walk with us on an ordinary Tuesday
                  morning and see how a calm school feels.
                </p>
              </div>
              <div className="pt-4">
                <p className="font-display text-2xl italic text-forest">
                  Dr. Nandita Rahman
                </p>
                <p className="mt-1 text-xs text-ink-subtle">
                  Principal &amp; Founding Educator (Fictional demo profile)
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-24">
        <Container>
          <Eyebrow tone="accent" className="mb-8">
            Senior Leadership Team
          </Eyebrow>
          <div className="grid border-t border-l border-rule md:grid-cols-3">
            {seniorTeam.map((leader) => (
              <article
                key={leader.id}
                className="border-r border-b border-rule bg-ivory-warm p-8"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center border border-forest/25 bg-ivory font-display text-lg text-forest">
                  {leader.initials}
                </div>
                <p className="type-eyebrow text-terracotta-text">
                  {leader.department}
                </p>
                <h3 className="font-display mt-2 text-2xl text-forest">
                  {leader.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-ink-muted">
                  {leader.role}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  {leader.bio}
                </p>
                <p className="mt-5 text-xs text-ink-subtle">
                  {leader.credentials}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-12">
            <ButtonLink href="/faculty" variant="link">
              View complete faculty directory <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </Container>
      </section>
    </PublicShell>
  );
}
