"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Check, FileUp, Info } from "lucide-react";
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
import { CLASS_PROGRAMS, SCHOOL } from "@/data/school";
import { cn } from "@/lib/cn";

const STEP_LABELS = [
  "Session",
  "Class",
  "Student",
  "Guardian",
  "Previous School",
  "Documents",
  "Review",
  "Confirmation",
];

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
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<DraftState>(INITIAL_DRAFT);
  const [error, setError] = useState("");
  const [reference, setReference] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const selectedClass =
    CLASS_PROGRAMS.find((c) => c.slug === draft.classSlug) ?? CLASS_PROGRAMS[0];

  const update = <K extends keyof DraftState>(key: K, val: DraftState[K]) => {
    setDraft((prev) => ({ ...prev, [key]: val }));
    if (error) setError("");
  };

  const validateStep = () => {
    if (step === 2 && (!draft.studentName.trim() || !draft.dateOfBirth)) {
      setError("Please enter the student's full name and date of birth.");
      return false;
    }
    if (
      step === 3 &&
      (!draft.guardianName.trim() ||
        !draft.guardianEmail.includes("@") ||
        !draft.guardianPhone.trim())
    ) {
      setError("Please enter guardian name, valid email address, and phone number.");
      return false;
    }
    if (step === 6 && !draft.declaration) {
      setError("Please confirm the fictional demo declaration before submitting.");
      return false;
    }
    setError("");
    return true;
  };

  const next = () => {
    if (!validateStep()) return;
    setStep((s) => Math.min(s + 1, 7));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const prev = () => {
    setError("");
    setStep((s) => Math.max(s - 1, 0));
  };

  const submit = async () => {
    if (!validateStep()) return;
    setSubmitting(true);
    try {
      // Connects to real DB/storage endpoint in Phase 8.
      // For Phase 4 preview, simulate validated receipt honestly.
      await new Promise((r) => setTimeout(r, 450));
      const code = `WBS-${draft.session.slice(0, 4)}-${String(
        Math.floor(1000 + Math.random() * 8999)
      )}`;
      setReference(code);
      setStep(7);
      toast({
        tone: "success",
        title: "Application preview recorded",
        description: `Reference ${code} generated (demo preview mode).`,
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
      setError("Only PDF, JPG, or PNG files are accepted.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Each document must be under 5 MB.");
      return;
    }
    setError("");
    setDraft((prev) => ({
      ...prev,
      docs: { ...prev.docs, [key]: `${file.name} (${Math.round(file.size / 1024)} KB)` },
    }));
  };

  return (
    <section className="py-14 lg:py-20">
      <Container className="max-w-4xl">
        {/* Progress Stepper */}
        <ol
          aria-label="Application progress"
          className="mb-10 grid grid-cols-4 gap-2 sm:grid-cols-8"
        >
          {STEP_LABELS.map((label, idx) => {
            const done = idx < step || step === 7;
            const current = idx === step && step !== 7;
            return (
              <li key={label} className="flex flex-col gap-1.5">
                <div
                  className={cn(
                    "h-1 w-full transition-colors",
                    done ? "bg-forest" : current ? "bg-terracotta" : "bg-rule"
                  )}
                />
                <span
                  className={cn(
                    "text-[10.5px] font-medium tracking-[0.06em] uppercase",
                    current ? "text-forest" : done ? "text-ink-muted" : "text-ink-subtle"
                  )}
                >
                  {idx + 1}. {label}
                </span>
              </li>
            );
          })}
        </ol>

        <div className="mb-6 flex items-start gap-3 border border-rule bg-sage-soft px-4 py-3 text-xs leading-relaxed text-forest">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>
            <strong>Demo Workflow Preview:</strong> This interactive 8-step
            wizard connects to persistent database storage and private file
            uploads in <strong>Phase 8</strong>. Submitting here does not
            automatically mean admission approval.
          </p>
        </div>

        <div className="border border-rule bg-ivory-warm p-6 sm:p-10">
          {step === 0 && (
            <div className="space-y-6">
              <Eyebrow tone="accent">Step 1 · Academic Session</Eyebrow>
              <h2 className="type-h2 text-forest">Select intended academic session</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {["2026–2027", "2027–2028"].map((ses) => (
                  <button
                    key={ses}
                    type="button"
                    onClick={() => update("session", ses)}
                    className={cn(
                      "border p-6 text-left transition-colors cursor-pointer",
                      draft.session === ses
                        ? "border-forest bg-ivory"
                        : "border-rule bg-ivory-warm hover:border-forest/45"
                    )}
                  >
                    <p className="font-display text-2xl text-forest tabular-nums">
                      {ses}
                    </p>
                    <p className="mt-1 text-xs text-ink-muted">
                      {ses === "2027–2028" ? "Primary open intake" : "Limited mid-year spaces"}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-6">
              <Eyebrow tone="accent">Step 2 · Intended Class</Eyebrow>
              <h2 className="type-h2 text-forest">Choose entry class</h2>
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
              <Eyebrow tone="accent">Step 3 · Student Information</Eyebrow>
              <h2 className="type-h2 text-forest">About the prospective learner</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField label="Child's Full Name" htmlFor="st-name" required>
                  <Input
                    id="st-name"
                    value={draft.studentName}
                    onChange={(e) => update("studentName", e.target.value)}
                    placeholder="Aarav Rahman"
                  />
                </FormField>
                <FormField label="Date of Birth" htmlFor="st-dob" required>
                  <Input
                    id="st-dob"
                    type="date"
                    value={draft.dateOfBirth}
                    onChange={(e) => update("dateOfBirth", e.target.value)}
                  />
                </FormField>
                <FormField label="Gender (Optional)" htmlFor="st-gender">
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
                <FormField label="Nationality" htmlFor="st-nat">
                  <Input
                    id="st-nat"
                    value={draft.nationality}
                    onChange={(e) => update("nationality", e.target.value)}
                  />
                </FormField>
              </div>
              <FormField label="Home Address" htmlFor="st-addr">
                <Textarea
                  id="st-addr"
                  rows={2}
                  value={draft.homeAddress}
                  onChange={(e) => update("homeAddress", e.target.value)}
                  placeholder="Street, neighborhood, city (use fictional details)"
                />
              </FormField>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <Eyebrow tone="accent">Step 4 · Guardian Information</Eyebrow>
              <h2 className="type-h2 text-forest">Primary parent or guardian</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField label="Guardian Full Name" htmlFor="gd-name" required>
                  <Input
                    id="gd-name"
                    value={draft.guardianName}
                    onChange={(e) => update("guardianName", e.target.value)}
                    placeholder="Nadia Rahman"
                  />
                </FormField>
                <FormField label="Relationship" htmlFor="gd-rel">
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
                <FormField label="Email Address" htmlFor="gd-email" required>
                  <Input
                    id="gd-email"
                    type="email"
                    value={draft.guardianEmail}
                    onChange={(e) => update("guardianEmail", e.target.value)}
                    placeholder="parent@example.com"
                  />
                </FormField>
                <FormField label="Phone Number" htmlFor="gd-phone" required>
                  <Input
                    id="gd-phone"
                    type="tel"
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
              <Eyebrow tone="accent">Step 5 · Previous Education</Eyebrow>
              <h2 className="type-h2 text-forest">Prior school context (if applicable)</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField label="Previous School / Nursery" htmlFor="pr-school">
                  <Input
                    id="pr-school"
                    value={draft.previousSchool}
                    onChange={(e) => update("previousSchool", e.target.value)}
                    placeholder="Leave blank if first school"
                  />
                </FormField>
                <FormField label="Last Class Completed" htmlFor="pr-grade">
                  <Input
                    id="pr-grade"
                    value={draft.previousGrade}
                    onChange={(e) => update("previousGrade", e.target.value)}
                    placeholder="e.g., Kindergarten"
                  />
                </FormField>
              </div>
              <FormField label="Interests or Learning Notes" htmlFor="pr-notes">
                <Textarea
                  id="pr-notes"
                  rows={3}
                  value={draft.learningNotes}
                  onChange={(e) => update("learningNotes", e.target.value)}
                  placeholder="Share any books, hobbies, languages, or care notes you'd like our educators to know."
                />
              </FormField>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-5">
              <Eyebrow tone="accent">Step 6 · Document Upload</Eyebrow>
              <h2 className="type-h2 text-forest">Supporting records</h2>
              <p className="text-sm text-ink-muted">
                PDF, JPG, or PNG · maximum 5 MB per file. Files are validated by
                type and size (server-side magic-byte storage activates in Phase 8).
              </p>
              <div className="divide-y divide-rule border-t border-b border-rule">
                {[
                  { key: "birth", label: "Birth Certificate" },
                  { key: "photo", label: "Recent Child Photograph" },
                  { key: "immunization", label: "Immunization Record" },
                  { key: "report", label: "Previous Progress Report (Optional)" },
                ].map((doc) => (
                  <label
                    key={doc.key}
                    className="flex flex-wrap items-center justify-between gap-4 py-4 cursor-pointer"
                  >
                    <div>
                      <p className="text-sm font-medium text-forest">{doc.label}</p>
                      <p className="text-xs text-ink-subtle">
                        {draft.docs[doc.key] ?? "No file selected"}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-2 border border-rule-strong px-3.5 py-2 text-xs font-medium text-forest hover:border-forest">
                      <FileUp className="h-3.5 w-3.5" aria-hidden="true" />
                      Choose File
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        className="sr-only"
                        onChange={(e) =>
                          handleFilePick(doc.key, e.target.files?.[0])
                        }
                      />
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-6">
              <Eyebrow tone="accent">Step 7 · Review</Eyebrow>
              <h2 className="type-h2 text-forest">Review application summary</h2>
              <dl className="divide-y divide-rule border-t border-b border-rule text-sm">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-ink-muted">Academic Session</dt>
                  <dd className="font-medium text-forest tabular-nums">{draft.session}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-ink-muted">Intended Class</dt>
                  <dd className="font-medium text-forest">{selectedClass.title} ({selectedClass.ageRange})</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-ink-muted">Student</dt>
                  <dd className="font-medium text-forest">{draft.studentName} · {draft.dateOfBirth}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-ink-muted">Guardian</dt>
                  <dd className="font-medium text-forest text-right">
                    {draft.guardianName} ({draft.guardianRelation})<br />
                    <span className="text-xs text-ink-muted">{draft.guardianEmail} · {draft.guardianPhone}</span>
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-ink-muted">Attached Files</dt>
                  <dd className="font-medium text-forest tabular-nums">
                    {Object.keys(draft.docs).length} selected
                  </dd>
                </div>
              </dl>
              <Checkbox
                checked={draft.declaration}
                onChange={(e) => update("declaration", e.target.checked)}
                label="I understand this is a fictional portfolio demo and that submission does not guarantee admission approval."
              />
            </div>
          )}

          {step === 7 && (
            <div className="space-y-5 py-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center border border-status-success/40 bg-status-success-bg text-status-success">
                <Check className="h-5 w-5" aria-hidden="true" />
              </div>
              <StatusBadge tone="warning">Pending Review (Demo)</StatusBadge>
              <h2 className="type-display text-forest">Application Received</h2>
              <p className="font-display text-2xl tabular-nums text-terracotta-text">
                {reference}
              </p>
              <p className="mx-auto max-w-md text-sm leading-relaxed text-ink-muted">
                Thank you, {draft.guardianName}. This confirms receipt for{" "}
                <strong>{draft.studentName}</strong> ({selectedClass.title},{" "}
                {draft.session}). Remember: submission initiates review and does
                not automatically approve admission.
              </p>
              <div className="pt-4 flex flex-wrap justify-center gap-3">
                <ButtonLink href="/admissions" variant="secondary">
                  Back to Admissions
                </ButtonLink>
                <ButtonLink href="/" variant="primary">
                  Return Home
                </ButtonLink>
              </div>
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="mt-5 border-l-2 border-status-danger bg-status-danger-bg px-4 py-2.5 text-sm text-status-danger"
            >
              {error}
            </p>
          )}

          {step < 7 && (
            <>
              <HairlineRule className="my-8" />
              <div className="flex flex-wrap items-center justify-between gap-4">
                <Button
                  variant="secondary"
                  onClick={prev}
                  disabled={step === 0}
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back
                </Button>
                {step < 6 ? (
                  <Button variant="primary" onClick={next}>
                    Continue
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    loading={submitting}
                    onClick={submit}
                  >
                    Submit Application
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
