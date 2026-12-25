"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  Accordion,
  Container,
  EmptyState,
  Input,
  Tabs,
} from "@/components/ui";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { useLocalizedData, usePageCopy } from "@/lib/i18n/useLocalizedData";

export function FaqClient() {
  const { t } = useLanguage();
  const copy = usePageCopy();
  const { faqs } = useLocalizedData();
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faqs
      .filter((f) => {
        const matchCat = cat === "All" || f.category === cat;
        const matchQ =
          !q ||
          f.question.toLowerCase().includes(q) ||
          f.answer.toLowerCase().includes(q);
        return matchCat && matchQ;
      })
      .map((f) => ({
        id: f.id,
        meta: f.categoryLabel,
        question: f.question,
        answer: f.answer,
      }));
  }, [cat, faqs, query]);

  return (
    <section className="py-16 lg:py-24">
      <Container className="max-w-5xl">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Tabs
            tabs={[...copy.faq.tabs]}
            activeId={cat}
            onChange={setCat}
            layoutId="faq-category-tabs"
            ariaLabel="Filter FAQ by category"
            className="min-w-0 flex-1"
          />
          <div className="relative w-full shrink-0 lg:w-64">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-subtle"
            />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.common.searchFaq}
              aria-label={t.common.searchFaq}
              className="pl-10"
            />
          </div>
        </div>

        {items.length === 0 ? (
          <EmptyState
            title={t.common.emptyTitle}
            description={t.common.emptyHint}
          />
        ) : (
          <Accordion items={items} />
        )}
      </Container>
    </section>
  );
}
