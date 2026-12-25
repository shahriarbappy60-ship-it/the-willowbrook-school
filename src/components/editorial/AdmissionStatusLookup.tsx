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

export function AdmissionStatusLookup() {
  const [refCode, setRefCode] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<null | {
    ref: string;
    status: string;
    updated: string;
    note: string;
  }>(null);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^WBS-\d{4}-\d{4}$/i.test(refCode.trim()) || !email.includes("@")) {
      setError("Enter a valid reference code (e.g., WBS-2027-4821) and guardian email.");
      setResult(null);
      return;
    }
    setError("");
    setResult({
      ref: refCode.trim().toUpperCase(),
      status: "Under Review (Demo)",
      updated: "Preview mode",
      note: "Once connected to the database in Phase 8, this lookup returns masked status history only — private student details are never publicly exposed.",
    });
  };

  return (
    <section className="py-14 lg:py-20">
      <Container className="max-w-2xl">
        <div className="mb-6 flex items-start gap-3 border border-rule bg-sage-soft px-4 py-3 text-xs leading-relaxed text-forest">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>
            To protect family privacy, status checks require both your unique
            application reference and guardian email address. Live database
            verification connects in <strong>Phase 8</strong>.
          </p>
        </div>

        <form
          onSubmit={handleLookup}
          noValidate
          className="space-y-5 border border-rule bg-ivory-warm p-7 sm:p-9"
        >
          <FormField
            label="Application Reference"
            htmlFor="status-ref"
            required
            hint="Format: WBS-2027-4821"
          >
            <Input
              id="status-ref"
              value={refCode}
              onChange={(e) => setRefCode(e.target.value)}
              placeholder="WBS-2027-4821"
              className="uppercase tabular-nums"
            />
          </FormField>
          <FormField label="Guardian Email" htmlFor="status-email" required>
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
            Check Status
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
