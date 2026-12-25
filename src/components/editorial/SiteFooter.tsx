"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { WillowbrookWordmark } from "@/components/brand/WillowbrookMarks";
import { Container } from "@/components/ui";
import { LanguageToggle } from "@/components/editorial/LanguageToggle";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { SCHOOL } from "@/data/school";

export function SiteFooter() {
  const { t } = useLanguage();

  const columns = [
    {
      heading: t.footer.colSchool,
      links: [
        { label: t.footer.about, href: "/about" },
        { label: t.footer.philosophy, href: "/philosophy" },
        { label: t.footer.leadership, href: "/leadership" },
        { label: t.footer.faculty, href: "/faculty" },
        { label: t.footer.academics, href: "/academics" },
      ],
    },
    {
      heading: t.footer.colAdmissions,
      links: [
        { label: t.footer.admissions, href: "/admissions" },
        { label: t.footer.apply, href: "/admissions/apply" },
        { label: t.footer.status, href: "/admissions/status" },
        { label: t.footer.faq, href: "/faq" },
        { label: t.footer.contact, href: "/contact" },
      ],
    },
    {
      heading: t.footer.colCampus,
      links: [
        { label: t.footer.campusLife, href: "/campus-life" },
        { label: t.footer.facilities, href: "/facilities" },
        { label: t.footer.activities, href: "/activities" },
        { label: t.footer.gallery, href: "/gallery" },
        { label: t.footer.news, href: "/news" },
        { label: t.footer.events, href: "/events" },
      ],
    },
  ];

  const telHref = `tel:${SCHOOL.contact.phone.replace(/\s+/g, "")}`;

  return (
    <footer className="bg-forest-deep text-ivory no-print">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5 lg:pr-10">
            <WillowbrookWordmark tone="light" compact />
            <p className="max-w-xs text-sm leading-relaxed text-sage/82">
              {t.brand.tagline}
            </p>
            <address className="not-italic space-y-1.5 text-sm text-sage/75">
              <p>{t.brand.addressLine1}</p>
              <p>{t.brand.addressLine2}</p>
              <p className="text-sage/70">{t.brand.hours}</p>
              <p className="pt-1.5">
                <a
                  href={telHref}
                  className="tabular-nums text-sage/85 underline-offset-4 hover:text-ivory hover:underline transition-colors"
                >
                  {SCHOOL.contact.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${SCHOOL.contact.admissionsEmail}`}
                  className="underline-offset-4 hover:text-ivory hover:underline transition-colors"
                >
                  {SCHOOL.contact.admissionsEmail}
                </a>
              </p>
            </address>
            <div className="pt-1">
              <LanguageToggle tone="light" compact />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {columns.map((col) => (
              <div key={col.heading}>
                <p className="type-eyebrow mb-4 text-sage/70">{col.heading}</p>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-block py-0.5 text-[14px] text-sage/82 transition-colors hover:text-ivory"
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

        <div className="mt-14 flex flex-col gap-4 border-t border-rule-dark pt-7 text-xs text-sage/70 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl">{t.brand.disclaimer}</p>
          <div className="flex shrink-0 flex-wrap items-center gap-5">
            <Link href="/login" className="hover:text-ivory transition-colors">
              {t.footer.portals}
            </Link>
            <Link href="/privacy" className="hover:text-ivory transition-colors">
              {t.footer.privacy}
            </Link>
            <Link href="/terms" className="hover:text-ivory transition-colors">
              {t.footer.terms}
            </Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 text-sage/80 hover:text-ivory transition-colors cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              {t.footer.backToTop}
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
