"use client";

import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, FileUp, Info, RotateCcw, X } from "lucide-react";
import {
  Button,
  ButtonLink,
  Checkbox,
  Container,
  Eyebrow,
  FormField,
  HairlineRule,
  Input,
  Select,
  StatusBadge,
  Textarea,
  useToast,
} from "@/components/ui";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { CLASS_PROGRAMS, SCHOOL } from "@/data/school";
import { cn } from "@/lib/cn";

const STORAGE_KEY = "willowbrook_admission_draft_v1";

interface DraftState {
  session: string;
  classSlug: string;
  studentName: string;
  dateOfBirth: string;
  gender: string;
  nationality: string;
  homeAddress: string;
  guardianName: string;
  guardianRelation: string;
  guardianPhone: string;
  guardianEmail: string;
  previousSchool: string;
  previousGrade: string;
  learningNotes: string;
  docs: Record<string, string>;
  declaration: boolean;
}

const INITIAL_DRAFT: DraftState = {
  session: SCHOOL.activeSession,
  classSlug: "grade-1",
  studentName: "",
  dateOfBirth: "",
  gender: "",
  nationality: "Bangladeshi",
  homeAddress: "",
  guardianName: "",
  guardianRelation: "Mother",
  guardianPhone: "",
  guardianEmail: "",
  previousSchool: "",
  previousGrade: "",
  learningNotes: "",
  docs: {},
  declaration: false,
};

export function AdmissionWizard() {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [step, setStep] = useState(0);
  const [maxReached, setMaxReached] = useState(0);
  const [draft, setDraft] = useState<DraftState>(INITIAL_DRAFT);
  const [hydrated, setHydrated] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [reference, setReference] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const stepLabels = t.wizard.steps;

  const persistDraft = (nextDraft: DraftState, nextStep: number) => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ draft: nextDraft, step: nextStep })
      );
      setSavedAt(
        new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      );
    } catch {
      // Ignore storage quota issues
    }
  };

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as { draft?: DraftState; step?: number };
          if (parsed.draft) setDraft({ ...INITIAL_DRAFT, ...parsed.draft });
          if (typeof parsed.step === "number" && parsed.step < 7) {
            setStep(parsed.step);
            setMaxReached(parsed.step);
          }
          setSavedAt("restored");
        }
      } catch {
        // Ignore malformed storage entries
      } finally {
        setHydrated(true);
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const selectedClass =
    CLASS_PROGRAMS.find((c) => c.slug === draft.classSlug) ?? CLASS_PROGRAMS[0];

  const update = <K extends keyof DraftState>(key: K, val: DraftState[K]) => {
    const nextDraft = { ...draft, [key]: val };
    setDraft(nextDraft);
    if (hydrated && step < 7) persistDraft(nextDraft, step);
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const clearDraft = () => {
    setDraft(INITIAL_DRAFT);
    setStep(0);
    setMaxReached(0);
    setFieldErrors({});
    setSavedAt(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // noop
    }
    toast({ tone: "info", title: t.wizard.clearDraft, description: "Started a fresh application." });
  };

  const focusField = (fieldId: string) => {
    window.requestAnimationFrame(() => {
      document.getElementById(fieldId)?.focus();
    });
  };

  const validateStep = (targetStep = step) => {
    const errs: Record<string, string> = {};
    let firstInvalidId: string | null = null;

    if (targetStep === 2) {
      if (!draft.studentName.trim()) {
        errs.studentName = t.wizard.errors.studentName;
        firstInvalidId ??= "st-name";
      }
      if (!draft.dateOfBirth) {
        errs.dateOfBirth = t.wizard.errors.dob;
        firstInvalidId ??= "st-dob";
      }
    }
    if (targetStep === 3) {
      if (!draft.guardianName.trim()) {
        errs.guardianName = t.wizard.errors.guardianName;
        firstInvalidId ??= "gd-name";
      }
      if (!draft.guardianEmail.includes("@")) {
        errs.guardianEmail = t.wizard.errors.email;
        firstInvalidId ??= "gd-email";
      }
      if (draft.guardianPhone.trim().length < 7) {
        errs.guardianPhone = t.wizard.errors.phone;
        firstInvalidId ??= "gd-phone";
      }
    }
    if (targetStep === 6 && !draft.declaration) {
      errs.declaration = t.wizard.errors.declaration;
    }

    setFieldErrors(errs);
    if (firstInvalidId) focusField(firstInvalidId);
    return Object.keys(errs).length === 0;
  };

  const goNext = () => {
    if (!validateStep()) return;
    const nextStep = Math.min(step + 1, 7);
    setStep(nextStep);
    setMaxReached((m) => Math.max(m, nextStep));
    if (hydrated && nextStep < 7) persistDraft(draft, nextStep);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goPrev = () => {
    setFieldErrors({});
    setStep((s) => Math.max(s - 1, 0));
  };

  const jumpTo = (target: number) => {
    if (step === 7 || target > maxReached) return;
    setFieldErrors({});
    setStep(target);
  };

  const submit = async () => {
    if (!validateStep(6)) return;
    setSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 350));
      const code = `WBS-${draft.session.slice(0, 4)}-${String(
        Math.floor(1000 + Math.random() * 8999)
      )}`;
      setReference(code);
      setStep(7);
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // noop
      }
      toast({
        tone: "success",
        title: t.wizard.s8Title,
        description: `Reference ${code}`,
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setSubmitting(false);
    }
  };

  const handleFilePick = (key: string, file: File | undefined) => {
    if (!file) return;
    const allowed = ["application/pdf", "image/jpeg", "image/png"];
    if (!allowed.includes(file.type)) {
      setFieldErrors({ docs: t.wizard.errors.fileType });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setFieldErrors({ docs: t.wizard.errors.fileSize });
      return;
    }
    setFieldErrors({});
    const nextDraft = {
      ...draft,
      docs: { ...draft.docs, [key]: `${file.name} (${Math.round(file.size / 1024)} KB)` },
    };
    setDraft(nextDraft);
    if (hydrated && step < 7) persistDraft(nextDraft, step);
  };

  const removeFile = (key: string) => {
    const nextDocs = { ...draft.docs };
    delete nextDocs[key];
    const nextDraft = { ...draft, docs: nextDocs };
    setDraft(nextDraft);
    if (hydrated && step < 7) persistDraft(nextDraft, step);
  };

  const stepOfText = t.wizard.stepOf
    .replace("{current}", String(Math.min(step + 1, 8)))
    .replace("{total}", "8");

  return (
    <section className="py-10 lg:py-16">
      <Container className="max-w-4xl">
        {/* Desktop Clickable Single-Line Stepper */}
        <ol
          aria-label="Application progress"
          className="mb-8 hidden grid-cols-8 gap-2 sm:grid"
        >
          {stepLabels.map((label, idx) => {
            const done = idx < step || step === 7;
            const current = idx === step && step !== 7;
            const canJump = step !== 7 && idx <= maxReached;
            return (
              <li key={label}>
                <button
                  type="button"
                  disabled={!canJump}
                  onClick={() => jumpTo(idx)}
                  aria-current={current ? "step" : undefined}
                  className={cn(
                    "flex w-full flex-col gap-1.5 text-left transition-opacity",
                    canJump ? "cursor-pointer" : "cursor-default opacity-65"
                  )}
                >
                  <span
                    className={cn(
                      "block h-1.5 w-full transition-colors",
                      done ? "bg-forest" : current ? "bg-terracotta" : "bg-rule"
                    )}
                  />
                  <span
                    className={cn(
                      "truncate text-[11px] font-medium",
                      current ? "text-forest" : done ? "text-ink-muted" : "text-ink-subtle"
                    )}
                  >
                    {idx + 1}. {label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Mobile Compact Progress Bar */}
        <div className="mb-6 sm:hidden">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-medium text-forest">
              {stepOfText} · {stepLabels[step]}
            </span>
            <span className="tabular-nums text-ink-subtle">
              {Math.round(((step + 1) / 8) * 100)}%
            </span>
          </div>
          <div className="h-1.5 w-full bg-rule">
            <div
              className="h-full bg-forest transition-all duration-300"
              style={{ width: `${((step + 1) / 8) * 100}%` }}
            />
          </div>
        </div>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border border-rule bg-sage-soft px-4 py-3 text-xs text-forest">
          <p className="flex items-center gap-2">
            <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              {t.wizard.demoNote}
              {savedAt && step < 7 && (
                <span className="ml-1.5 text-forest/75">
                  · {t.wizard.draftSaved} ({savedAt})
                </span>
              )}
            </span>
          </p>
          {step < 7 && (
            <button
              type="button"
              onClick={clearDraft}
              className="inline-flex items-center gap-1 font-medium text-forest underline-offset-4 hover:underline cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              {t.wizard.clearDraft}
            </button>
          )}
        </div>

        <div className="border border-rule bg-ivory-warm p-6 sm:p-9">
          {step === 0 && (
            <div className="space-y-6">
              <Eyebrow tone="accent">{t.wizard.s1Eyebrow}</Eyebrow>
              <h2 className="type-h2 text-forest">{t.wizard.s1Title}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {["2026–2027", "2027–2028"].map((ses) => (
                  <button
                    key={ses}
                    type="button"
                    onClick={() => update("session", ses)}
                    className={cn(
                      "flex items-center justify-between border p-6 text-left transition-colors cursor-pointer",
                      draft.session === ses
                        ? "border-forest bg-ivory"
                        : "border-rule bg-ivory-warm hover:border-forest/45"
                    )}
                  >
                    <div>
                      <p className="font-display text-2xl text-forest tabular-nums">
                        {ses}
                      </p>
                      <p className="mt-1 text-xs text-ink-muted">
                        {ses === "2027–2028" ? t.wizard.s1Primary : t.wizard.s1Limited}
                      </p>
                    </div>
                    {draft.session === ses && (
                      <Check className="h-4 w-4 shrink-0 text-terracotta-text" aria-hidden="true" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-6">
              <Eyebrow tone="accent">{t.wizard.s2Eyebrow}</Eyebrow>
              <h2 className="type-h2 text-forest">{t.wizard.s2Title}</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {CLASS_PROGRAMS.map((c) => (
                  <button
                    key={c.slug}
                    type="button"
                    onClick={() => update("classSlug", c.slug)}
                    className={cn(
                      "flex items-center justify-between border px-5 py-4 text-left transition-colors cursor-pointer",
                      draft.classSlug === c.slug
                        ? "border-forest bg-ivory"
                        : "border-rule hover:border-forest/45"
                    )}
                  >
                    <div>
                      <p className="font-display text-xl text-forest">{c.title}</p>
                      <p className="text-xs text-ink-muted">
                        {c.stage} · {c.ageRange}
                      </p>
                    </div>
                    {draft.classSlug === c.slug && (
                      <Check className="h-4 w-4 text-terracotta-text" aria-hidden="true" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <Eyebrow tone="accent">{t.wizard.s3Eyebrow}</Eyebrow>
              <h2 className="type-h2 text-forest">{t.wizard.s3Title}</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField
                  label={t.wizard.fields.studentName}
                  htmlFor="st-name"
                  required
                  error={fieldErrors.studentName}
                >
                  <Input
                    id="st-name"
                    autoComplete="name"
                    aria-invalid={Boolean(fieldErrors.studentName)}
                    value={draft.studentName}
                    onChange={(e) => update("studentName", e.target.value)}
                    placeholder="Aarav Rahman"
                  />
                </FormField>
                <FormField
                  label={t.wizard.fields.dob}
                  htmlFor="st-dob"
                  required
                  error={fieldErrors.dateOfBirth}
                >
                  <Input
                    id="st-dob"
                    type="date"
                    autoComplete="bday"
                    aria-invalid={Boolean(fieldErrors.dateOfBirth)}
                    value={draft.dateOfBirth}
                    onChange={(e) => update("dateOfBirth", e.target.value)}
                  />
                </FormField>
                <FormField label={t.wizard.fields.gender} htmlFor="st-gender">
                  <Select
                    id="st-gender"
                    value={draft.gender}
                    onChange={(e) => update("gender", e.target.value)}
                  >
                    <option value="">Prefer not to say</option>
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                  </Select>
                </FormField>
                <FormField label={t.wizard.fields.nationality} htmlFor="st-nat">
                  <Input
                    id="st-nat"
                    value={draft.nationality}
                    onChange={(e) => update("nationality", e.target.value)}
                  />
                </FormField>
              </div>
              <FormField label={t.wizard.fields.address} htmlFor="st-addr">
                <Textarea
                  id="st-addr"
                  rows={2}
                  autoComplete="street-address"
                  value={draft.homeAddress}
                  onChange={(e) => update("homeAddress", e.target.value)}
                  placeholder="House, road, area, city"
                />
              </FormField>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <Eyebrow tone="accent">{t.wizard.s4Eyebrow}</Eyebrow>
              <h2 className="type-h2 text-forest">{t.wizard.s4Title}</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField
                  label={t.wizard.fields.guardianName}
                  htmlFor="gd-name"
                  required
                  error={fieldErrors.guardianName}
                >
                  <Input
                    id="gd-name"
                    autoComplete="name"
                    aria-invalid={Boolean(fieldErrors.guardianName)}
                    value={draft.guardianName}
                    onChange={(e) => update("guardianName", e.target.value)}
                    placeholder="Nadia Rahman"
                  />
                </FormField>
                <FormField label={t.wizard.fields.relationship} htmlFor="gd-rel">
                  <Select
                    id="gd-rel"
                    value={draft.guardianRelation}
                    onChange={(e) => update("guardianRelation", e.target.value)}
                  >
                    <option>Mother</option>
                    <option>Father</option>
                    <option>Legal Guardian</option>
                  </Select>
                </FormField>
                <FormField
                  label={t.wizard.fields.email}
                  htmlFor="gd-email"
                  required
                  error={fieldErrors.guardianEmail}
                >
                  <Input
                    id="gd-email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    aria-invalid={Boolean(fieldErrors.guardianEmail)}
                    value={draft.guardianEmail}
                    onChange={(e) => update("guardianEmail", e.target.value)}
                    placeholder="parent@example.com"
                  />
                </FormField>
                <FormField
                  label={t.wizard.fields.phone}
                  htmlFor="gd-phone"
                  required
                  error={fieldErrors.guardianPhone}
                >
                  <Input
                    id="gd-phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    aria-invalid={Boolean(fieldErrors.guardianPhone)}
                    value={draft.guardianPhone}
                    onChange={(e) => update("guardianPhone", e.target.value)}
                    placeholder="+880 1700 000000"
                  />
                </FormField>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <Eyebrow tone="accent">{t.wizard.s5Eyebrow}</Eyebrow>
              <h2 className="type-h2 text-forest">{t.wizard.s5Title}</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField label={t.wizard.fields.prevSchool} htmlFor="pr-school">
                  <Input
                    id="pr-school"
                    value={draft.previousSchool}
                    onChange={(e) => update("previousSchool", e.target.value)}
                    placeholder="Leave blank if first school"
                  />
                </FormField>
                <FormField label={t.wizard.fields.prevGrade} htmlFor="pr-grade">
                  <Input
                    id="pr-grade"
                    value={draft.previousGrade}
                    onChange={(e) => update("previousGrade", e.target.value)}
                    placeholder="e.g., Kindergarten"
                  />
                </FormField>
              </div>
              <FormField label={t.wizard.fields.notes} htmlFor="pr-notes">
                <Textarea
                  id="pr-notes"
                  rows={3}
                  value={draft.learningNotes}
                  onChange={(e) => update("learningNotes", e.target.value)}
                  placeholder="Share books, hobbies, languages, or care notes you'd like our educators to know."
                />
              </FormField>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-5">
              <Eyebrow tone="accent">{t.wizard.s6Eyebrow}</Eyebrow>
              <h2 className="type-h2 text-forest">{t.wizard.s6Title}</h2>
              <p className="text-sm text-ink-muted">{t.wizard.fileHelp}</p>
              <div className="divide-y divide-rule border-t border-b border-rule">
                {(
                  [
                    { key: "birth", label: t.wizard.docs.birth },
                    { key: "photo", label: t.wizard.docs.photo },
                    { key: "immunization", label: t.wizard.docs.immunization },
                    { key: "report", label: t.wizard.docs.report },
                  ] as const
                ).map((doc) => {
                  const selected = draft.docs[doc.key];
                  return (
                    <div
                      key={doc.key}
                      className="flex flex-wrap items-center justify-between gap-4 py-4"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-forest">{doc.label}</p>
                        <p className="truncate text-xs text-ink-subtle">
                          {selected ?? t.wizard.noFile}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {selected && (
                          <button
                            type="button"
                            onClick={() => removeFile(doc.key)}
                            aria-label={`${t.wizard.removeFile} ${doc.label}`}
                            className="inline-flex min-h-[40px] items-center gap-1 border border-rule-strong px-3 text-xs font-medium text-status-danger hover:border-status-danger cursor-pointer"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                            {t.wizard.removeFile}
                          </button>
                        )}
                        <label className="inline-flex min-h-[40px] items-center gap-2 border border-rule-strong px-3.5 py-2 text-xs font-medium text-forest hover:border-forest cursor-pointer">
                          <FileUp className="h-3.5 w-3.5" aria-hidden="true" />
                          {t.wizard.chooseFile}
                          <input
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png"
                            className="sr-only"
                            onChange={(e) => {
                              handleFilePick(doc.key, e.target.files?.[0]);
                              e.target.value = "";
                            }}
                          />
                        </label>
                      </div>
                    </div>
                  );
                })}
              </div>
              {fieldErrors.docs && (
                <p role="alert" className="text-sm font-medium text-status-danger">
                  {fieldErrors.docs}
                </p>
              )}
            </div>
          )}

          {step === 6 && (
            <div className="space-y-6">
              <Eyebrow tone="accent">{t.wizard.s7Eyebrow}</Eyebrow>
              <h2 className="type-h2 text-forest">{t.wizard.s7Title}</h2>
              <dl className="divide-y divide-rule border-t border-b border-rule text-sm">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-ink-muted">{t.wizard.reviewLabels.session}</dt>
                  <dd className="font-medium text-forest tabular-nums">{draft.session}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-ink-muted">{t.wizard.reviewLabels.intendedClass}</dt>
                  <dd className="font-medium text-forest">
                    {selectedClass.title} ({selectedClass.ageRange})
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-ink-muted">{t.wizard.reviewLabels.student}</dt>
                  <dd className="font-medium text-forest">
                    {draft.studentName} · {draft.dateOfBirth}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-ink-muted">{t.wizard.reviewLabels.guardian}</dt>
                  <dd className="text-right font-medium text-forest">
                    {draft.guardianName} ({draft.guardianRelation})
                    <br />
                    <span className="text-xs text-ink-muted">
                      {draft.guardianEmail} · {draft.guardianPhone}
                    </span>
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-ink-muted">{t.wizard.reviewLabels.files}</dt>
                  <dd className="font-medium text-forest tabular-nums">
                    {Object.keys(draft.docs).length} {t.wizard.reviewLabels.selectedSuffix}
                  </dd>
                </div>
              </dl>
              <div className="space-y-2">
                <Checkbox
                  checked={draft.declaration}
                  onChange={(e) => update("declaration", e.target.checked)}
                  label={t.wizard.declaration}
                />
                {fieldErrors.declaration && (
                  <p role="alert" className="text-sm font-medium text-status-danger">
                    {fieldErrors.declaration}
                  </p>
                )}
              </div>
            </div>
          )}

          {step === 7 && (
            <div className="space-y-5 py-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center border border-status-success/40 bg-status-success-bg text-status-success">
                <Check className="h-5 w-5" aria-hidden="true" />
              </div>
              <StatusBadge tone="warning">{t.wizard.s8Badge}</StatusBadge>
              <h2 className="type-display text-forest">{t.wizard.s8Title}</h2>
              <p className="font-display text-2xl tabular-nums text-terracotta-text">
                {reference}
              </p>
              <p className="mx-auto max-w-md text-sm leading-relaxed text-ink-muted">
                {draft.guardianName} — {draft.studentName} ({selectedClass.title},{" "}
                {draft.session}).
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-4">
                <ButtonLink href="/admissions/status" variant="secondary">
                  {t.wizard.s8StatusBtn}
                </ButtonLink>
                <ButtonLink href="/" variant="primary">
                  {t.wizard.s8HomeBtn}
                </ButtonLink>
              </div>
            </div>
          )}

          {step < 7 && (
            <>
              <HairlineRule className="my-8" />
              <div className="flex flex-wrap items-center justify-between gap-4">
                <Button variant="secondary" onClick={goPrev} disabled={step === 0}>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  {t.wizard.back}
                </Button>
                {step < 6 ? (
                  <Button variant="primary" onClick={goNext}>
                    {t.wizard.next}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                ) : (
                  <Button variant="primary" loading={submitting} onClick={submit}>
                    {t.wizard.submit}
                  </Button>
                )}
              </div>
            </>
          )}
        </div>
      </Container>
    </section>
  );
}
