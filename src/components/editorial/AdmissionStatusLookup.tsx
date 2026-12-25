"use client";

import React, { useState } from "react";
import { Search, Info } from "lucide-react";
import {
  Button,
  Container,
  FormField,
  HairlineRule,
  Input,
  StatusBadge,
} from "@/components/ui";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function AdmissionStatusLookup() {
  const { t } = useLanguage();
  const [refCode, setRefCode] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<null | {
    ref: string;
    status: string;
    note: string;
  }>(null);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^WBS-\d{4}-\d{4}$/i.test(refCode.trim()) || !email.includes("@")) {
      setError(t.statusLookup.error);
      setResult(null);
      return;
    }
    setError("");
    setResult({
      ref: refCode.trim().toUpperCase(),
      status: t.statusLookup.previewBadge,
      note: t.statusLookup.previewNote,
    });
  };

  return (
    <section className="py-14 lg:py-20">
      <Container className="max-w-2xl">
        <div className="mb-6 flex items-start gap-3 border border-rule bg-sage-soft px-4 py-3 text-xs leading-relaxed text-forest">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{t.statusLookup.notice}</p>
        </div>

        <form
          onSubmit={handleLookup}
          noValidate
          className="space-y-5 border border-rule bg-ivory-warm p-7 sm:p-9"
        >
          <FormField
            label={t.statusLookup.refLabel}
            htmlFor="status-ref"
            required
            hint={t.statusLookup.refHint}
          >
            <Input
              id="status-ref"
              value={refCode}
              onChange={(e) => setRefCode(e.target.value)}
              placeholder="WBS-2027-4821"
              className="uppercase tabular-nums"
            />
          </FormField>
          <FormField label={t.statusLookup.emailLabel} htmlFor="status-email" required>
            <Input
              id="status-email"
              type="email"
              autoComplete="email"
              inputMode="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="parent@example.com"
            />
          </FormField>
          {error && (
            <p role="alert" className="text-sm font-medium text-status-danger">
              {error}
            </p>
          )}
          <Button type="submit" variant="primary">
            <Search className="h-4 w-4" aria-hidden="true" />
            {t.statusLookup.submit}
          </Button>
        </form>

        {result && (
          <div className="mt-8 border border-rule bg-ivory-warm p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-display text-2xl tabular-nums text-forest">
                {result.ref}
              </p>
              <StatusBadge tone="warning">{result.status}</StatusBadge>
            </div>
            <HairlineRule className="my-4" />
            <p className="text-sm leading-relaxed text-ink-muted">{result.note}</p>
          </div>
        )}
      </Container>
    </section>
  );
}
