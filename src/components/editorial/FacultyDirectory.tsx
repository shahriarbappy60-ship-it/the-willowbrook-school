"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import {
  Button,
  ButtonLink,
  Container,
  Dialog,
  EmptyState,
  Eyebrow,
  HairlineRule,
  Input,
  Tabs,
} from "@/components/ui";
import { PageHero } from "@/components/editorial/PageHero";
import { Reveal } from "@/components/editorial/Reveal";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { useLocalizedData, usePageCopy } from "@/lib/i18n/useLocalizedData";
import { cn } from "@/lib/cn";

type LocalizedFaculty = ReturnType<typeof useLocalizedData>["faculty"][number];

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
function formatDigits(value: string | number, isBn: boolean) {
  const str = String(value);
  if (!isBn) return str;
  return str.replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

function EducatorCard({
  member,
  yearsLabel,
  readProfileLabel,
  isBn,
  onSelect,
}: {
  member: LocalizedFaculty;
  yearsLabel: string;
  readProfileLabel: string;
  isBn: boolean;
  onSelect: (member: LocalizedFaculty) => void;
}) {
  return (
    <article className="group flex h-full min-w-0 flex-col border border-rule bg-ivory-warm transition-colors duration-300 hover:border-forest/40">
      <button
        type="button"
        onClick={() => onSelect(member)}
        className="flex h-full w-full min-w-0 flex-col text-left cursor-pointer focus-visible:outline-offset-[-2px]"
      >
        {/* Editorial 3:4 Portrait */}
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-ivory-muted">
          {member.image ? (
            <Image
              src={member.image}
              alt={`${member.name} — ${member.role}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center font-display text-4xl text-forest/70">
              {member.initials}
            </div>
          )}
        </div>

        {/* Calm Editorial Card Body */}
        <div className="flex min-w-0 flex-1 flex-col p-6 sm:p-7">
          <div className="flex items-center justify-between gap-2">
            <p className="type-eyebrow min-w-0 truncate text-terracotta-text">
              {member.departmentLabel}
            </p>
            <span className="shrink-0 text-[11.5px] font-medium tabular-nums text-ink-subtle whitespace-nowrap">
              {formatDigits(member.tenureYears, isBn)} {yearsLabel}
            </span>
          </div>

          <h3
            className={cn(
              "font-display mt-2.5 text-[1.5rem] leading-snug text-forest transition-colors group-hover:text-terracotta-text sm:text-[1.625rem]",
              isBn && "leading-[1.45]"
            )}
          >
            {member.name}
          </h3>
          <p className="mt-1 text-[13.5px] font-medium text-ink-muted">
            {member.role}
          </p>

          <p className="mt-3.5 line-clamp-2 text-[14px] leading-relaxed text-ink-muted">
            {member.bio}
          </p>

          <div className="mt-auto min-w-0 pt-5">
            <div className="flex min-w-0 items-center justify-between gap-3 border-t border-rule pt-4">
              <span className="min-w-0 truncate text-[12px] text-ink-subtle">
                {member.credentials}
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 text-[12.5px] font-medium text-forest transition-colors group-hover:text-terracotta-text">
                <span>{readProfileLabel}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </div>
        </div>
      </button>
    </article>
  );
}

function FeaturedEducatorCard({
  member,
  eyebrow,
  yearsFullLabel,
  readProfileLabel,
  secondaryAction,
  isBn,
  onSelect,
}: {
  member: LocalizedFaculty;
  eyebrow: string;
  yearsFullLabel: string;
  readProfileLabel: string;
  secondaryAction?: { label: string; href: string };
  isBn: boolean;
  onSelect: (member: LocalizedFaculty) => void;
}) {
  return (
    <article className="grid w-full min-w-0 overflow-hidden border border-rule bg-ivory-warm lg:grid-cols-12">
      <button
        type="button"
        onClick={() => onSelect(member)}
        aria-label={`${readProfileLabel}: ${member.name}`}
        className="group relative block aspect-[4/5] w-full overflow-hidden bg-ivory-muted sm:aspect-[4/3] lg:col-span-5 lg:aspect-auto lg:min-h-[460px] cursor-pointer"
      >
        {member.image ? (
          <Image
            src={member.image}
            alt={`${member.name} — ${member.role}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-display text-5xl text-forest/70">
            {member.initials}
          </div>
        )}
      </button>

      <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 lg:p-12 xl:p-14">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Eyebrow tone="accent">{eyebrow}</Eyebrow>
            <span className="text-[12px] font-medium tabular-nums text-ink-subtle">
              {formatDigits(member.tenureYears, isBn)} {yearsFullLabel}
            </span>
          </div>

          <h2
            className={cn(
              "font-display mt-4 text-[2rem] leading-[1.15] text-forest sm:text-[2.5rem] lg:text-[2.75rem]",
              isBn && "leading-[1.3]"
            )}
          >
            {member.name}
          </h2>
          <p className="mt-1.5 text-[15px] font-medium text-ink-muted">
            {member.role}
          </p>

          {member.quote && (
            <blockquote
              className={cn(
                "mt-6 border-l-2 border-terracotta/60 pl-5 font-display text-[1.25rem] italic leading-[1.45] text-forest sm:text-[1.4rem]",
                isBn && "not-italic leading-[1.65]"
              )}
            >
              “{member.quote}”
            </blockquote>
          )}

          <p className="type-body mt-6 max-w-2xl text-ink-muted">{member.bio}</p>
        </div>

        <div className="mt-8">
          <HairlineRule className="mb-6" />
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-sm text-[12.5px] leading-relaxed text-ink-subtle">
              {member.credentials}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => onSelect(member)}
              >
                {readProfileLabel}
              </Button>
              {secondaryAction && (
                <Link
                  href={secondaryAction.href}
                  className="editorial-link text-forest hover:text-terracotta-text"
                >
                  <span>{secondaryAction.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function FacultyDirectory() {
  const { t, lang } = useLanguage();
  const copy = usePageCopy();
  const { faculty } = useLocalizedData();
  const isBn = lang === "bn";

  const [dept, setDept] = useState("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<LocalizedFaculty | null>(null);

  const tabsWithCounts = useMemo(() => {
    return copy.faculty.tabs.map((tab) => ({
      ...tab,
      count:
        tab.id === "All"
          ? faculty.length
          : faculty.filter((m) => m.department === tab.id).length,
    }));
  }, [copy.faculty.tabs, faculty]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faculty.filter((member) => {
      const matchDept = dept === "All" || member.department === dept;
      const matchQuery =
        !q ||
        member.name.toLowerCase().includes(q) ||
        member.role.toLowerCase().includes(q) ||
        member.department.toLowerCase().includes(q) ||
        member.departmentLabel.toLowerCase().includes(q) ||
        member.credentials.toLowerCase().includes(q) ||
        member.bio.toLowerCase().includes(q);
      return matchDept && matchQuery;
    });
  }, [dept, query, faculty]);

  const isDefaultView = dept === "All" && query.trim() === "";
  const featuredPrincipal = isDefaultView ? filtered[0] : null;
  const gridMembers = isDefaultView ? filtered.slice(1) : filtered;

  const departmentCount = useMemo(
    () => new Set(faculty.map((m) => m.department)).size,
    [faculty]
  );

  return (
    <>
      <PageHero
        eyebrow={copy.faculty.eyebrow}
        title={copy.faculty.title}
        description={copy.faculty.description}
        breadcrumbs={[
          { label: copy.breadcrumbs.home, href: "/" },
          { label: copy.breadcrumbs.about, href: "/about" },
          { label: copy.breadcrumbs.faculty },
        ]}
      />

      {/* Quiet Stats Strip */}
      <section
        aria-label="Faculty overview"
        className="border-b border-rule bg-ivory-warm"
      >
        <Container>
          <div className="grid grid-cols-3 divide-x divide-rule">
            <div className="py-5 pr-4 sm:flex sm:items-baseline sm:gap-3 sm:py-6 sm:pr-6">
              <p className="font-display text-2xl leading-none tabular-nums text-forest sm:text-3xl">
                {formatDigits(faculty.length, isBn)}
              </p>
              <p className="mt-1.5 text-[12px] leading-snug text-ink-muted sm:mt-0 sm:text-[13px]">
                {copy.faculty.stats.educators}
              </p>
            </div>
            <div className="px-4 py-5 sm:flex sm:items-baseline sm:gap-3 sm:px-6 sm:py-6">
              <p className="font-display text-2xl leading-none tabular-nums text-forest sm:text-3xl">
                {formatDigits(departmentCount, isBn)}
              </p>
              <p className="mt-1.5 text-[12px] leading-snug text-ink-muted sm:mt-0 sm:text-[13px]">
                {copy.faculty.stats.departments}
              </p>
            </div>
            <div className="py-5 pl-4 sm:flex sm:items-baseline sm:gap-3 sm:py-6 sm:pl-6">
              <p className="font-display text-2xl leading-none tabular-nums text-forest sm:text-3xl">
                {t.home.stats[1].value}
              </p>
              <p className="mt-1.5 text-[12px] leading-snug text-ink-muted sm:mt-0 sm:text-[13px]">
                {copy.faculty.stats.ratio}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Main Directory */}
      <section className="overflow-x-clip py-12 sm:py-16 lg:py-20">
        <Container className="min-w-0">
          {/* Filter Tabs + Search Toolbar */}
          <div className="mb-10 flex min-w-0 flex-col gap-5 lg:mb-12 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
            <Tabs
              tabs={tabsWithCounts}
              activeId={dept}
              onChange={(next) => setDept(next)}
              layoutId="faculty-dept-tabs"
              ariaLabel="Filter faculty by department"
              className="w-full min-w-0 lg:w-auto"
            />
            <div className="relative w-full lg:max-w-xs shrink-0">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-subtle"
              />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.common.searchFaculty}
                aria-label="Search faculty directory"
                className={cn("pl-10", query && "pr-10")}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label={copy.faculty.clearSearch}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 p-1 text-ink-subtle transition-colors hover:text-forest cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              title={t.common.emptyTitle}
              description={t.common.emptyHint}
              action={
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setDept("All");
                    setQuery("");
                  }}
                >
                  {copy.faculty.resetFilters}
                </Button>
              }
            />
          ) : (
            <div className="space-y-10 lg:space-y-12">
              {/* Featured Principal Lead in Default View */}
              {featuredPrincipal && (
                <Reveal>
                  <FeaturedEducatorCard
                    member={featuredPrincipal}
                    eyebrow={copy.faculty.featuredEyebrow}
                    yearsFullLabel={copy.faculty.yearsFullLabel}
                    readProfileLabel={copy.faculty.readProfile}
                    secondaryAction={{
                      label: copy.faculty.readLetter,
                      href: "/leadership",
                    }}
                    isBn={isBn}
                    onSelect={setSelected}
                  />
                </Reveal>
              )}

              {/* Single filtered result (e.g., Early Years): full editorial spread */}
              {!isDefaultView && gridMembers.length === 1 && (
                <Reveal>
                  <FeaturedEducatorCard
                    member={gridMembers[0]}
                    eyebrow={gridMembers[0].departmentLabel}
                    yearsFullLabel={copy.faculty.yearsFullLabel}
                    readProfileLabel={copy.faculty.readProfile}
                    isBn={isBn}
                    onSelect={setSelected}
                  />
                </Reveal>
              )}

              {/* Portrait Grid (balanced across phone, tablet & desktop) */}
              {gridMembers.length > (isDefaultView ? 0 : 1) && (
                <div
                  className={cn(
                    "grid gap-6 sm:grid-cols-2 sm:gap-7",
                    gridMembers.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3 lg:gap-8"
                  )}
                >
                  {gridMembers.map((member, idx) => (
                    <Reveal
                      key={member.id}
                      delay={Math.min(idx * 0.05, 0.25)}
                      className="h-full min-w-0"
                    >
                      <EducatorCard
                        member={member}
                        yearsLabel={copy.faculty.yearsLabel}
                        readProfileLabel={copy.faculty.readProfile}
                        isBn={isBn}
                        onSelect={setSelected}
                      />
                    </Reveal>
                  ))}

                  {/* Balanced Courtyard Visit Card fills the final row cleanly in default view */}
                  {isDefaultView && (
                    <Reveal
                      delay={0.2}
                      className="h-full min-w-0 sm:col-span-1 lg:col-span-2"
                    >
                      <div className="flex h-full flex-col justify-between border border-forest/15 bg-sage-soft p-7 sm:p-9 lg:p-12">
                        <div>
                          <Eyebrow tone="default">
                            {copy.faculty.visitCard.eyebrow}
                          </Eyebrow>
                          <h3
                            className={cn(
                              "font-display mt-4 max-w-lg text-[1.75rem] leading-[1.2] text-forest sm:text-[2.15rem] lg:text-[2.35rem]",
                              isBn && "leading-[1.35]"
                            )}
                          >
                            {copy.faculty.visitCard.title}
                          </h3>
                          <p className="type-body mt-4 max-w-xl text-forest/80">
                            {copy.faculty.visitCard.description}
                          </p>
                        </div>

                        <div className="mt-8 border-t border-forest/15 pt-6">
                          <div className="flex flex-wrap items-center gap-5">
                            <ButtonLink href="/contact" variant="primary" size="md">
                              {copy.faculty.visitCard.button}
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </ButtonLink>
                            <Link
                              href="/leadership"
                              className="editorial-link text-forest hover:text-terracotta-text"
                            >
                              {copy.faculty.readLetter}
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  )}
                </div>
              )}
            </div>
          )}
        </Container>
      </section>

      {/* Educator Profile Modal */}
      <Dialog
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.name ?? ""}
        description={selected?.role}
        maxWidthClass="max-w-3xl"
        footer={
          selected ? (
            <div className="flex w-full flex-wrap items-center justify-between gap-3">
              <Link
                href="/contact"
                onClick={() => setSelected(null)}
                className="editorial-link text-forest hover:text-terracotta-text"
              >
                <span>{copy.faculty.contactLink}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setSelected(null)}
              >
                {copy.faculty.profileClose}
              </Button>
            </div>
          ) : undefined
        }
      >
        {selected && (
          <div className="grid gap-6 sm:grid-cols-12 sm:gap-8">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-ivory-muted sm:col-span-5">
              {selected.image ? (
                <Image
                  src={selected.image}
                  alt={`${selected.name} — ${selected.role}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 320px"
                  className="object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-display text-4xl text-forest/70">
                  {selected.initials}
                </div>
              )}
            </div>
            <div className="flex flex-col sm:col-span-7">
              <Eyebrow tone="accent">{selected.departmentLabel}</Eyebrow>

              {selected.quote && (
                <blockquote
                  className={cn(
                    "mt-4 border-l-2 border-terracotta/60 pl-4 font-display text-xl italic leading-snug text-forest",
                    isBn && "not-italic leading-[1.6]"
                  )}
                >
                  “{selected.quote}”
                </blockquote>
              )}

              <p className="type-body mt-4 text-ink-muted">{selected.bio}</p>

              <dl className="mt-6 divide-y divide-rule border-t border-b border-rule text-[13.5px]">
                <div className="grid grid-cols-3 gap-3 py-3">
                  <dt className="text-ink-subtle">{copy.faculty.departmentLabel}</dt>
                  <dd className="col-span-2 font-medium text-forest">
                    {selected.departmentLabel}
                  </dd>
                </div>
                <div className="grid grid-cols-3 gap-3 py-3">
                  <dt className="text-ink-subtle">{copy.faculty.experienceLabel}</dt>
                  <dd className="col-span-2 font-medium tabular-nums text-forest">
                    {formatDigits(selected.tenureYears, isBn)}{" "}
                    {copy.faculty.yearsFullLabel}
                  </dd>
                </div>
                <div className="grid grid-cols-3 gap-3 py-3">
                  <dt className="text-ink-subtle">{copy.faculty.credentialsLabel}</dt>
                  <dd className="col-span-2 text-ink-muted">
                    {selected.credentials}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        )}
      </Dialog>
    </>
  );
}
