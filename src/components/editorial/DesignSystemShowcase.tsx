"use client";

import React, { useState } from "react";
import { ArrowRight, BookOpen, Calendar, Check, FileText } from "lucide-react";
import {
  Accordion,
  Button,
  ButtonLink,
  Checkbox,
  Container,
  Dialog,
  EditorialTag,
  EmptyState,
  Eyebrow,
  FormField,
  HairlineRule,
  Input,
  LoadingSkeleton,
  Pagination,
  SectionHeader,
  Select,
  StatusBadge,
  Tabs,
  Textarea,
  useToast,
} from "@/components/ui";
import {
  DemoDisclaimerStrip,
  WillowbrookCrest,
  WillowbrookWordmark,
} from "@/components/brand/WillowbrookMarks";
import { Reveal, RuleDraw } from "@/components/editorial/Reveal";

const PALETTE = [
  { name: "Warm Ivory", token: "--ivory", hex: "#F7F5EF", role: "Primary background canvas", darkText: true },
  { name: "Deep Forest", token: "--forest", hex: "#202C25", role: "Primary dark anchor & headings", darkText: false },
  { name: "Muted Terracotta", token: "--terracotta", hex: "#B96F52", role: "Brand accent rules & marks", darkText: false },
  { name: "Terracotta Ink", token: "--terracotta-text", hex: "#964F35", role: "AA-verified text accent on ivory", darkText: false },
  { name: "Soft Sage", token: "--sage", hex: "#D9DFD3", role: "Secondary tonal band & quiet tint", darkText: true },
  { name: "Charcoal", token: "--charcoal", hex: "#252525", role: "Body copy ink", darkText: false },
  { name: "Muted Ivory", token: "--ivory-muted", hex: "#EEEBE2", role: "Alternating editorial band", darkText: true },
  { name: "Rule Hairline", token: "--rule", hex: "#D6D1C6", role: "Structural 1px dividers", darkText: true },
];

const SAMPLE_TABS = [
  { id: "all", label: "All Programs", count: 7 },
  { id: "early", label: "Early Years", count: 2 },
  { id: "primary", label: "Primary Years", count: 5 },
];

const SAMPLE_FAQ = [
  {
    id: "ds-1",
    meta: "Typography",
    question: "Why pair Newsreader with Noto Serif Bengali?",
    answer:
      "Newsreader delivers optical editorial poise at display scale without theatrical excess, while Noto Serif Bengali harmonizes stroke contrast and generous line-height so Bengali vowel signs and conjuncts render crisply alongside English headlines.",
  },
  {
    id: "ds-2",
    meta: "Accessibility",
    question: "How is color contrast handled with Muted Terracotta?",
    answer:
      "Raw terracotta (#B96F52) is reserved for decorative hairlines, graphic accents, and large visual surfaces. Small text links and labels use Terracotta Ink (#964F35), which exceeds WCAG AA contrast (5.1:1) on Warm Ivory (#F7F5EF).",
  },
  {
    id: "ds-3",
    meta: "Composition",
    question: "Why avoid shadows and pill buttons across the system?",
    answer:
      "Instead of generic rounded-card shadows, hierarchy is built through asymmetric whitespace, deliberate scale shifts, tonal canvas transitions (Ivory → Sage → Deep Forest), and disciplined 1px hairline rules.",
  },
];

export function DesignSystemShowcase() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [page, setPage] = useState(2);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [consent, setConsent] = useState(true);

  const handleSampleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setEmailError("Please enter a valid email address (e.g., parent@example.com).");
      toast({
        tone: "error",
        title: "Validation required",
        description: "Please correct the highlighted field before submitting.",
      });
      return;
    }
    setEmailError("");
    toast({
      tone: "success",
      title: "Sample form validated",
      description: `Recorded design-system test input for ${email}.`,
    });
  };

  return (
    <div className="min-h-screen bg-ivory">
      <DemoDisclaimerStrip />

      {/* Top Specimen Header */}
      <header className="border-b border-rule bg-ivory">
        <Container className="flex h-[72px] items-center justify-between gap-4 sm:h-[76px]">
          <WillowbrookWordmark showBengali compact className="sm:hidden" />
          <WillowbrookWordmark showBengali className="hidden sm:inline-flex" />
          <div className="flex shrink-0 items-center gap-3">
            <EditorialTag className="hidden md:inline-block">
              Phase 2 · Design System
            </EditorialTag>
            <ButtonLink href="/" variant="secondary" size="sm">
              Home
            </ButtonLink>
          </div>
        </Container>
      </header>

      <main id="main-content">
        {/* Hero Specimen */}
        <section className="border-b border-rule py-20 lg:py-28">
          <Container>
            <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <Eyebrow tone="accent" className="mb-5">
                  Brand Identity &amp; Living Specification
                </Eyebrow>
                <h1 className="type-hero text-forest">
                  A place to grow,{" "}
                  <em className="italic font-light text-terracotta-text">
                    wonder
                  </em>{" "}
                  and become.
                </h1>
                <p
                  lang="bn"
                  className="font-bengali-serif mt-6 text-xl text-ink-muted sm:text-2xl"
                >
                  বেড়ে ওঠা, বিস্ময় আর নিজেকে গড়ে তোলার একটি শান্ত প্রাঙ্গণ।
                </p>
              </div>
              <div className="flex flex-col items-start gap-6 border-t border-rule pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                <WillowbrookCrest size={56} className="text-forest" />
                <p className="type-body text-ink-muted">
                  Built on editorial restraint, hairline geometry, optical serif
                  typography, and native bilingual English &amp; Bengali clarity.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* Brand Marks on Three Canvases */}
        <section className="border-b border-rule py-16 lg:py-24">
          <Container>
            <SectionHeader
              eyebrow="01 · Brand Marks"
              title="Architectural crest & wordmark"
              description="The courtyard willow arch scales cleanly from 24px navigation headers to monumental print watermarks."
              className="mb-12"
            />
            <div className="grid gap-px border border-rule bg-rule md:grid-cols-3">
              <div className="flex flex-col justify-between gap-12 bg-ivory p-8 lg:p-10">
                <span className="type-eyebrow text-ink-subtle">On Warm Ivory</span>
                <WillowbrookWordmark tone="dark" showBengali />
                <p className="type-caption">Primary navigation, letters, admissions documents.</p>
              </div>
              <div className="flex flex-col justify-between gap-12 bg-sage p-8 lg:p-10">
                <span className="type-eyebrow text-forest/75">On Soft Sage</span>
                <WillowbrookWordmark tone="dark" />
                <p className="text-[13px] text-forest/80">Quiet feature bands, campus publications, brochures.</p>
              </div>
              <div className="flex flex-col justify-between gap-12 bg-forest p-8 lg:p-10">
                <span className="type-eyebrow text-sage/80">On Deep Forest</span>
                <WillowbrookWordmark tone="light" showBengali />
                <p className="text-[13px] text-sage/75">Institutional footer, dark editorial bands, hero overlays.</p>
              </div>
            </div>
          </Container>
        </section>

        {/* Color Tokens */}
        <section className="border-b border-rule py-16 lg:py-24">
          <Container>
            <SectionHeader
              eyebrow="02 · Color Tokens"
              title="Disciplined institutional palette"
              description="Warm ivory canvas anchored by deep forest ink, muted terracotta accents, and soft sage secondary surfaces."
              className="mb-12"
            />
            <div className="grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
              {PALETTE.map((swatch) => (
                <div key={swatch.token} className="bg-ivory-warm">
                  <div
                    className="h-32 w-full"
                    style={{ backgroundColor: swatch.hex }}
                    aria-hidden="true"
                  />
                  <div className="border-t border-rule px-5 py-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-display text-lg text-forest">
                        {swatch.name}
                      </p>
                      <span className="type-eyebrow tabular-nums text-ink-subtle">
                        {swatch.hex}
                      </span>
                    </div>
                    <code className="mt-1.5 block text-xs font-medium text-terracotta-text">
                      {swatch.token}
                    </code>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      {swatch.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Typography Scale */}
        <section className="border-b border-rule py-16 lg:py-24">
          <Container>
            <SectionHeader
              eyebrow="03 · Typography"
              title="English & Bengali optical hierarchy"
              description="Newsreader + Plus Jakarta Sans paired with Noto Serif Bengali + Noto Sans Bengali via next/font/google."
              className="mb-12"
            />
            <RuleDraw className="mb-10" />
            <div className="space-y-10">
              <Reveal className="grid gap-4 border-b border-rule pb-8 md:grid-cols-12">
                <div className="md:col-span-3">
                  <code className="text-xs font-medium text-terracotta-text">.type-hero</code>
                  <p className="mt-1 text-xs text-ink-muted">clamp(2.75rem → 5.5rem)</p>
                </div>
                <div className="md:col-span-9">
                  <p className="type-hero text-forest">Cultivating Quiet Confidence</p>
                </div>
              </Reveal>

              <Reveal className="grid gap-4 border-b border-rule pb-8 md:grid-cols-12">
                <div className="md:col-span-3">
                  <code className="text-xs font-medium text-terracotta-text">.type-display</code>
                  <p className="mt-1 text-xs text-ink-muted">clamp(2.1rem → 3.6rem)</p>
                </div>
                <div className="md:col-span-9">
                  <p className="type-display text-forest">
                    Inquiry, warmth, and intellectual discipline.
                  </p>
                </div>
              </Reveal>

              <Reveal className="grid gap-4 border-b border-rule pb-8 md:grid-cols-12">
                <div className="md:col-span-3">
                  <code className="text-xs font-medium text-terracotta-text">lang=&quot;bn&quot;</code>
                  <p className="mt-1 text-xs text-ink-muted">Noto Serif &amp; Sans Bengali</p>
                </div>
                <div className="space-y-3 md:col-span-9">
                  <p lang="bn" className="font-bengali-serif text-3xl text-forest">
                    শিশুর কৌতূহলই তার প্রথম পাঠশালা।
                  </p>
                  <p lang="bn" className="font-bengali-sans max-w-2xl text-[15.5px] text-ink-muted">
                    আমাদের প্রাথমিক শিক্ষাক্রমে ইংরেজি ও বাংলা ভাষার পাশাপাশি প্রকৃতি, সংগীত, শিল্পকলা ও বৈজ্ঞানিক অনুসন্ধানকে সমান গুরুত্ব দেওয়া হয়।
                  </p>
                </div>
              </Reveal>

              <Reveal className="grid gap-4 md:grid-cols-12">
                <div className="md:col-span-3">
                  <code className="text-xs font-medium text-terracotta-text">.type-lead / .type-body</code>
                  <p className="mt-1 text-xs text-ink-muted">Plus Jakarta Sans · 15.5px base</p>
                </div>
                <div className="space-y-4 md:col-span-9 max-w-2xl">
                  <p className="type-lead text-forest">
                    Each morning begins beneath the courtyard trees, where small classes gather before stepping into studios, gardens, and sunlit reading rooms.
                  </p>
                  <p className="type-body text-ink-muted">
                    Tabular numeric ledger alignment ensures attendance, fee schedules, and assessment records read cleanly: <span className="tabular-nums font-medium text-forest">2026–2027 · 18:1 · 96.4% · ৳145,000</span>.
                  </p>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>

        {/* Buttons, Badges & Statuses */}
        <section className="border-b border-rule bg-ivory-muted/60 py-16 lg:py-24">
          <Container>
            <SectionHeader
              eyebrow="04 · Actions & Status"
              title="Buttons, links & ledger badges"
              description="Crisp 2px architectural geometry — no pill-button clutter, clear hover and focus-visible states."
              className="mb-12"
            />
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="space-y-8 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-4">
                  <Button variant="primary">Apply for Admission</Button>
                  <Button variant="secondary">Book a Campus Visit</Button>
                  <Button variant="accent">Review Application</Button>
                  <Button variant="ghost">Quiet Action</Button>
                  <Button variant="danger">Archive Record</Button>
                  <Button variant="link">
                    Read Prospectus <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap items-center gap-4 bg-forest p-6">
                  <Button variant="outlineDark">Explore Campus Life</Button>
                  <Button variant="primary" className="border-ivory bg-ivory text-forest hover:bg-sage">
                    Parent Portal
                  </Button>
                  <Button loading variant="outlineDark">
                    Saving…
                  </Button>
                </div>
              </div>
              <div className="space-y-5 border-t border-rule pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                <p className="type-eyebrow text-ink-subtle">Workflow &amp; CMS Status Badges</p>
                <div className="flex flex-wrap gap-2.5">
                  <StatusBadge tone="neutral">Draft</StatusBadge>
                  <StatusBadge tone="warning">In Review</StatusBadge>
                  <StatusBadge tone="success">Published</StatusBadge>
                  <StatusBadge tone="info">Waitlisted</StatusBadge>
                  <StatusBadge tone="terracotta">Info Requested</StatusBadge>
                  <StatusBadge tone="danger">Rejected</StatusBadge>
                  <StatusBadge tone="sage">Enrolled</StatusBadge>
                </div>
                <div className="pt-2 flex flex-wrap gap-2.5">
                  <EditorialTag>Early Years</EditorialTag>
                  <EditorialTag>Autumn Term</EditorialTag>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Interactive Forms, Tabs, Dialog, Toast */}
        <section className="border-b border-rule py-16 lg:py-24">
          <Container>
            <SectionHeader
              eyebrow="05 · Interactive Controls"
              title="Forms, tabs, dialogs & feedback"
              description="Test live keyboard navigation, form validation, modal escape handling, and toast notifications."
              className="mb-12"
            />
            <div className="grid gap-14 lg:grid-cols-12">
              <form
                onSubmit={handleSampleSubmit}
                noValidate
                className="space-y-5 border border-rule bg-ivory-warm p-7 lg:col-span-6 lg:p-9"
              >
                <h3 className="type-h3 text-forest">Enquiry Form Specimen</h3>
                <HairlineRule />
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField label="Guardian Name" htmlFor="ds-name" required>
                    <Input id="ds-name" placeholder="Farhana Rahman" />
                  </FormField>
                  <FormField label="Intended Class" htmlFor="ds-class">
                    <Select id="ds-class" defaultValue="grade-1">
                      <option value="seedlings">Seedlings (Age 3)</option>
                      <option value="sprouts">Sprouts (Age 4)</option>
                      <option value="grade-1">Grade 1 (Age 6)</option>
                      <option value="grade-3">Grade 3 (Age 8)</option>
                    </Select>
                  </FormField>
                </div>
                <FormField
                  label="Email Address"
                  htmlFor="ds-email"
                  required
                  hint="Try submitting empty to see accessible error styling."
                  error={emailError}
                >
                  <Input
                    id="ds-email"
                    type="email"
                    value={email}
                    aria-invalid={Boolean(emailError)}
                    aria-describedby={emailError ? "ds-email-error" : "ds-email-hint"}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError("");
                    }}
                    placeholder="parent@example.com"
                  />
                </FormField>
                <FormField label="Message" htmlFor="ds-msg">
                  <Textarea id="ds-msg" rows={3} placeholder="Tell us a little about your child..." />
                </FormField>
                <Checkbox
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  label="I understand this is a fictional demo form."
                  description="No real message or personal data is sent to an external server."
                />
                <div className="flex flex-wrap gap-3 pt-2">
                  <Button type="submit" variant="primary">
                    <Check className="h-4 w-4" /> Test Validation
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => setDialogOpen(true)}
                  >
                    Open Dialog
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() =>
                      toast({
                        tone: "info",
                        title: "Admissions Notice",
                        description: "Sample toast notification triggered.",
                      })
                    }
                  >
                    Trigger Toast
                  </Button>
                </div>
              </form>

              <div className="space-y-10 lg:col-span-6">
                <div>
                  <p className="type-eyebrow mb-4 text-ink-subtle">Underline Tabs</p>
                  <Tabs
                    tabs={SAMPLE_TABS}
                    activeId={activeTab}
                    onChange={setActiveTab}
                    ariaLabel="Program categories"
                  />
                  <div className="mt-5 flex items-center gap-3 text-sm text-ink-muted">
                    <BookOpen className="h-4 w-4 text-terracotta-text" />
                    <span>
                      Showing filtered scope:{" "}
                      <strong className="font-medium text-forest">{activeTab}</strong>
                    </span>
                  </div>
                </div>

                <div>
                  <p className="type-eyebrow mb-4 text-ink-subtle">Accessible Accordion</p>
                  <Accordion items={SAMPLE_FAQ} />
                </div>

                <div>
                  <p className="type-eyebrow mb-4 text-ink-subtle">Pagination</p>
                  <Pagination page={page} totalPages={6} onPageChange={setPage} />
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Empty & Loading States */}
        <section className="py-16 lg:py-24">
          <Container>
            <SectionHeader
              eyebrow="06 · System States"
              title="Empty, loading & dialog patterns"
              className="mb-12"
            />
            <div className="grid gap-8 md:grid-cols-2">
              <EmptyState
                icon={<FileText className="h-7 w-7 stroke-[1.35]" />}
                title="No announcements published"
                description="When teachers or administrators publish notices for this term, they will appear cleanly in this ledger."
                action={<Button size="sm" variant="secondary">Create Notice</Button>}
              />
              <div className="flex flex-col justify-center gap-4 border border-rule bg-ivory-warm p-8">
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-ink-subtle" />
                  <span className="type-eyebrow text-ink-subtle">Loading Skeletons</span>
                </div>
                <LoadingSkeleton className="h-6 w-2/3" />
                <LoadingSkeleton className="h-4 w-full" />
                <LoadingSkeleton className="h-4 w-5/6" />
                <div className="mt-2 grid grid-cols-3 gap-3">
                  <LoadingSkeleton className="h-16 w-full" />
                  <LoadingSkeleton className="h-16 w-full" />
                  <LoadingSkeleton className="h-16 w-full" />
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <DemoDisclaimerStrip tone="dark" className="bg-forest" />

      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        title="Confirm Prospectus Request"
        description="Accessible modal primitive supporting Escape key dismissal, backdrop click, and locked page scrolling."
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setDialogOpen(false);
                toast({
                  tone: "success",
                  title: "Action confirmed",
                  description: "Modal confirmation callback executed cleanly.",
                });
              }}
            >
              Confirm
            </Button>
          </>
        }
      >
        <p className="type-body text-ink-muted">
          The same dialog pattern will be reused across Admin deletion
          confirmations, Admission status transitions, and Result publication
          approvals.
        </p>
      </Dialog>
    </div>
  );
}
