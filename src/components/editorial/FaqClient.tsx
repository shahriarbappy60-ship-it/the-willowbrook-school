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
import { FAQ_ITEMS } from "@/data/school";

const FAQ_TABS = [
  { id: "All", label: "All Questions" },
  { id: "Admissions", label: "Admissions" },
  { id: "Academics", label: "Academics" },
  { id: "Campus Life", label: "Campus Life" },
  { id: "Fees & Policies", label: "Fees & Policies" },
];

export function FaqClient() {
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((f) => {
      const matchCat = cat === "All" || f.category === cat;
      const matchQ =
        !q ||
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q);
      return matchCat && matchQ;
    }).map((f) => ({
      id: f.id,
      meta: f.category,
      question: f.question,
      answer: f.answer,
    }));
  }, [cat, query]);

  return (
    <section className="py-16 lg:py-24">
      <Container className="max-w-4xl">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Tabs
            tabs={FAQ_TABS}
            activeId={cat}
            onChange={setCat}
            layoutId="faq-category-tabs"
            ariaLabel="Filter FAQ by category"
          />
          <div className="relative w-full sm:max-w-xs">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-subtle"
            />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions..."
              aria-label="Search frequently asked questions"
              className="pl-10"
            />
          </div>
        </div>

        {items.length === 0 ? (
          <EmptyState
            title="No matching questions"
            description="Try a different keyword or select All Questions."
          />
        ) : (
          <Accordion items={items} />
        )}
      </Container>
    </section>
  );
}
