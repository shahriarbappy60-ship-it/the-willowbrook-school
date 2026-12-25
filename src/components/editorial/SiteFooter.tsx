import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  DemoDisclaimerStrip,
  WillowbrookWordmark,
} from "@/components/brand/WillowbrookMarks";
import { ButtonLink, Container } from "@/components/ui";
import { SCHOOL } from "@/data/school";

const FOOTER_COLUMNS = [
  {
    heading: "The School",
    links: [
      { label: "About Willowbrook", href: "/about" },
      { label: "Our Philosophy", href: "/philosophy" },
      { label: "Leadership", href: "/leadership" },
      { label: "Faculty & Teachers", href: "/faculty" },
    ],
  },
  {
    heading: "Learning",
    links: [
      { label: "Academics Overview", href: "/academics" },
      { label: "Seedlings (Ages 3–4)", href: "/academics/seedlings" },
      { label: "Sprouts (Ages 4–5)", href: "/academics/sprouts" },
      { label: "Grades 1 – 3", href: "/academics/grade-1" },
      { label: "Grades 4 – 5", href: "/academics/grade-5" },
    ],
  },
  {
    heading: "Campus & Journal",
    links: [
      { label: "Campus Life", href: "/campus-life" },
      { label: "Facilities", href: "/facilities" },
      { label: "Student Activities", href: "/activities" },
      { label: "News & Announcements", href: "/news" },
      { label: "Events Calendar", href: "/events" },
      { label: "Photo Gallery", href: "/gallery" },
    ],
  },
  {
    heading: "Admissions & Portals",
    links: [
      { label: "Admissions Overview", href: "/admissions" },
      { label: "Apply Online", href: "/admissions/apply" },
      { label: "Application Status", href: "/admissions/status" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact & Visits", href: "/contact" },
      { label: "Parent & Staff Portals", href: "/login" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-forest-deep text-ivory no-print">
      <div className="border-b border-rule-dark">
        <Container className="py-14 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <WillowbrookWordmark tone="light" showBengali className="mb-7" />
              <p className="font-display text-3xl leading-[1.15] text-ivory sm:text-4xl lg:text-[2.85rem] max-w-2xl">
                {SCHOOL.tagline}
              </p>
              <p
                lang="bn"
                className="font-bengali-serif mt-3.5 text-lg text-sage/80"
              >
                {SCHOOL.bengaliTagline}
              </p>
            </div>
            <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end lg:text-right">
              <p className="text-sm leading-relaxed text-sage/75 max-w-xs">
                Now welcoming morning visit enquiries for the{" "}
                <strong className="font-medium text-ivory">
                  {SCHOOL.activeSession}
                </strong>{" "}
                academic session.
              </p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href="/contact" variant="outlineDark" size="sm">
                  Book a Visit
                </ButtonLink>
                <ButtonLink
                  href="/admissions/apply"
                  variant="ghost"
                  size="sm"
                  className="text-sage hover:bg-ivory/10 hover:text-ivory"
                >
                  Apply Online <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-14 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4 lg:pr-8">
            <p className="type-eyebrow text-sage/65">Campus</p>
            <address className="not-italic space-y-1.5 text-sm leading-relaxed text-sage/85">
              <p>{SCHOOL.address.line1}</p>
              <p>Dhaka 1212, Bangladesh</p>
              <p className="pt-2 text-sage/70">{SCHOOL.address.hours}</p>
              <p className="text-sage/70">{SCHOOL.address.admissionsHours}</p>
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
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {FOOTER_COLUMNS.map((col) => (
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
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-ivory">
              Terms &amp; Conditions
            </Link>
            <Link href="/faq" className="transition-colors hover:text-ivory">
              FAQ
            </Link>
            <Link href="/design-system" className="text-sage/65 transition-colors hover:text-ivory">
              Design Spec
            </Link>
          </div>
        </div>
      </Container>

      <DemoDisclaimerStrip tone="dark" className="bg-[#111814]" />
    </footer>
  );
}
