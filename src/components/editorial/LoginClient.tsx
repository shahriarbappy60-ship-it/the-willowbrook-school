"use client";

import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";
import { WillowbrookCrest, WillowbrookWordmark } from "@/components/brand/WillowbrookMarks";
import { LanguageToggle } from "@/components/editorial/LanguageToggle";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function LoginClient() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen flex-col bg-ivory">
      <header className="border-b border-rule bg-ivory">
        <Container className="flex h-[68px] items-center justify-between gap-2 sm:gap-4">
          <Link href="/" aria-label="The Willowbrook School" className="min-w-0 shrink">
            <WillowbrookWordmark tone="dark" compact />
          </Link>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <LanguageToggle tone="dark" compact />
            <ButtonLink href="/" variant="secondary" size="sm" className="hidden sm:inline-flex">
              {t.login.homeShort}
            </ButtonLink>
          </div>
        </Container>
      </header>

      <main id="main-content" className="flex flex-1 items-center justify-center px-5 py-16">
        <Container className="max-w-lg">
          <div className="border border-rule bg-ivory-warm p-8 sm:p-11">
            <div className="mb-7 flex items-center gap-3">
              <WillowbrookCrest size={34} className="text-forest" />
              <Eyebrow tone="accent">{t.login.eyebrow}</Eyebrow>
            </div>
            <h1 className="type-h2 text-forest">{t.login.title}</h1>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              {t.login.body}
            </p>
            <div className="mt-6 flex items-start gap-2.5 border border-rule bg-ivory px-4 py-3 text-xs leading-relaxed text-ink-muted">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terracotta-text" aria-hidden="true" />
              <span>{t.login.note}</span>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ButtonLink href="/" variant="primary">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {t.login.homeBtn}
              </ButtonLink>
              <Link href="/admissions/apply" className="editorial-link text-forest">
                {t.login.applyLink}
              </Link>
              <Link href="/admissions/status" className="editorial-link text-forest">
                {t.login.statusLink}
              </Link>
            </div>
          </div>
        </Container>
      </main>
    </div>
  );
}
