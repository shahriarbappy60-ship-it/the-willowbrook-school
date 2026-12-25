"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WillowbrookWordmark } from "@/components/brand/WillowbrookMarks";
import { ButtonLink, Container } from "@/components/ui";
import { LanguageToggle } from "@/components/editorial/LanguageToggle";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { SCHOOL } from "@/data/school";

export function SiteFooter() {
  const { lang, t } = useLanguage();

  const columns = [
    {
      heading: t.footer.colSchool,
      links: [
        { label: t.nav.children.aboutSchool.label, href: "/about" },
        { label: t.nav.children.philosophy.label, href: "/philosophy" },
        { label: t.nav.children.leadership.label, href: "/leadership" },
        { label: t.nav.children.faculty.label, href: "/faculty" },
      ],
    },
    {
      heading: t.footer.colLearning,
      links: [
        { label: t.nav.children.academicsOverview.label, href: "/academics" },
        { label: t.nav.children.earlyYears.label, href: "/academics/seedlings" },
        { label: t.nav.children.lowerPrimary.label, href: "/academics/grade-1" },
        { label: t.nav.children.upperPrimary.label, href: "/academics/grade-5" },
      ],
    },
    {
      heading: t.footer.colCampus,
      links: [
        { label: t.nav.children.campusLife.label, href: "/campus-life" },
        { label: t.nav.children.facilities.label, href: "/facilities" },
        { label: t.nav.children.activities.label, href: "/activities" },
        { label: t.nav.children.news.label, href: "/news" },
        { label: t.nav.children.events.label, href: "/events" },
        { label: t.nav.children.gallery.label, href: "/gallery" },
      ],
    },
    {
      heading: t.footer.colAdmissions,
      links: [
        { label: t.nav.children.admissionsOverview.label, href: "/admissions" },
        { label: t.nav.children.applyOnline.label, href: "/admissions/apply" },
        { label: t.nav.children.appStatus.label, href: "/admissions/status" },
        { label: t.nav.children.faq.label, href: "/faq" },
        { label: t.nav.children.contact.label, href: "/contact" },
        { label: t.footer.portalLink, href: "/login" },
      ],
    },
  ];

  return (
    <footer className="bg-forest-deep text-ivory no-print">
      <div className="border-b border-rule-dark">
        <Container className="py-14 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <WillowbrookWordmark tone="light" showBengali className="mb-7" />
              <p className="font-display text-3xl leading-[1.18] text-ivory sm:text-4xl lg:text-[2.75rem] max-w-2xl">
                {t.brand.tagline}
              </p>
              <p
                lang={lang === "bn" ? "en" : "bn"}
                className="font-bengali-serif mt-3.5 text-lg text-sage/80"
              >
                {t.brand.taglineEcho}
              </p>
            </div>
            <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end lg:text-right">
              <p className="text-sm leading-relaxed text-sage/75 max-w-xs">
                {t.footer.invitePrefix}{" "}
                <strong className="font-medium text-ivory">
                  {SCHOOL.activeSession}
                </strong>{" "}
                {t.footer.inviteSuffix}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <ButtonLink href="/contact" variant="outlineDark" size="sm">
                  {t.home.bookAVisit}
                </ButtonLink>
                <ButtonLink
                  href="/admissions/apply"
                  variant="ghost"
                  size="sm"
                  className="text-sage hover:bg-ivory/10 hover:text-ivory"
                >
                  {t.home.applyOnline}{" "}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-14 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4 lg:pr-8">
            <p className="type-eyebrow text-sage/65">{t.footer.campusHeading}</p>
            <address className="not-italic space-y-1.5 text-sm leading-relaxed text-sage/85">
              <p>{t.brand.addressLine1}</p>
              <p>{t.brand.addressLine2}</p>
              <p className="pt-2 text-sage/70">{t.brand.hours}</p>
              <p className="text-sage/70">{t.brand.admissionsHours}</p>
            </address>
            <div className="space-y-1 pt-2 text-sm">
              <p className="tabular-nums text-ivory/90">{SCHOOL.contact.phone}</p>
              <p>
                <a
                  href={`mailto:${SCHOOL.contact.admissionsEmail}`}
                  className="text-sage/80 underline-offset-4 hover:text-ivory hover:underline"
                >
                  {SCHOOL.contact.admissionsEmail}
                </a>
              </p>
            </div>
            <div className="pt-2">
              <LanguageToggle tone="light" />
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {columns.map((col) => (
              <div key={col.heading}>
                <p className="type-eyebrow mb-4 text-sage/65">{col.heading}</p>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[13.5px] text-sage/80 transition-colors hover:text-ivory"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-rule-dark pt-7 text-xs text-sage/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SCHOOL.name}.</p>
          <div className="flex flex-wrap gap-6">
            <Link href="/privacy" className="transition-colors hover:text-ivory">
              {t.footer.privacy}
            </Link>
            <Link href="/terms" className="transition-colors hover:text-ivory">
              {t.footer.terms}
            </Link>
            <Link href="/faq" className="transition-colors hover:text-ivory">
              {t.nav.children.faq.label}
            </Link>
            <Link href="/design-system" className="text-sage/65 transition-colors hover:text-ivory">
              {t.footer.designSpec}
            </Link>
          </div>
        </div>
      </Container>

      <div className="border-t border-rule-dark bg-[#111814] text-xs leading-relaxed text-sage/75">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-5 py-2.5 sm:px-8 lg:px-14">
          <p>
            <strong className="font-semibold text-ivory">
              {t.brand.disclaimerLabel}
            </strong>{" "}
            {t.brand.disclaimerBody}
          </p>
          <span className="font-bengali-sans text-[11px] text-sage/70">
            {lang === "bn" ? "Fictional Portfolio Demo" : "কাল্পনিক প্রদর্শনী প্রকল্প"}
          </span>
        </div>
      </div>
    </footer>
  );
}
