"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  CLASS_PROGRAMS,
  FACULTY,
  FAQ_ITEMS,
  NEWS_ARTICLES,
  SCHOOL_EVENTS,
} from "@/data/school";
import { EASE_EDITORIAL } from "@/lib/motion";

interface SearchEntry {
  title: string;
  subtitle: string;
  category: string;
  href: string;
  keywords: string;
}

const STATIC_PAGES: SearchEntry[] = [
  { title: "About the School", subtitle: "Story, mission & vision", category: "Page", href: "/about", keywords: "history founded 2008 mission vision" },
  { title: "Our Philosophy", subtitle: "Inquiry-led bilingual pedagogy", category: "Page", href: "/philosophy", keywords: "pedagogy inquiry bengali approach" },
  { title: "Leadership", subtitle: "Principal's message & SLT", category: "Page", href: "/leadership", keywords: "principal nandita rahman head" },
  { title: "Faculty & Teachers", subtitle: "Educator directory", category: "Page", href: "/faculty", keywords: "teachers staff educators" },
  { title: "Academics Overview", subtitle: "Early Years to Grade 5", category: "Page", href: "/academics", keywords: "curriculum classes subjects" },
  { title: "Admissions Overview", subtitle: "Process, documents & tuition", category: "Page", href: "/admissions", keywords: "fees tuition apply documents requirements" },
  { title: "Apply Online", subtitle: "8-step admission wizard", category: "Admissions", href: "/admissions/apply", keywords: "application form enroll register" },
  { title: "Check Application Status", subtitle: "Lookup by reference code", category: "Admissions", href: "/admissions/status", keywords: "status reference track application" },
  { title: "Campus Life", subtitle: "Daily rhythm & pastoral care", category: "Page", href: "/campus-life", keywords: "hours schedule lunch dining care" },
  { title: "Facilities", subtitle: "Courtyard, library & studios", category: "Page", href: "/facilities", keywords: "library garden atelier classroom" },
  { title: "Student Activities", subtitle: "Choir, ceramics & clubs", category: "Page", href: "/activities", keywords: "clubs music art yoga athletics" },
  { title: "Events Calendar", subtitle: "Open mornings & recitals", category: "Page", href: "/events", keywords: "calendar dates open morning ics" },
  { title: "Photo Gallery", subtitle: "Editorial campus plates", category: "Page", href: "/gallery", keywords: "photos images pictures" },
  { title: "Contact & Visit", subtitle: "Book a morning courtyard walk", category: "Page", href: "/contact", keywords: "address phone email visit tour map" },
  { title: "FAQ", subtitle: "Answers for families", category: "Page", href: "/faq", keywords: "questions help hours age" },
  { title: "Portals Sign In", subtitle: "Admin, Teacher & Parent access", category: "Portal", href: "/login", keywords: "login portal parent teacher admin" },
];

export function QuickSearch({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");

  const index = useMemo<SearchEntry[]>(() => {
    const classes = CLASS_PROGRAMS.map((c) => ({
      title: `${c.title} (${c.ageRange})`,
      subtitle: c.summary,
      category: "Class",
      href: `/academics/${c.slug}`,
      keywords: `${c.stage} ${c.homeroomLead} ${c.tuitionAnnualDemo}`,
    }));
    const news = NEWS_ARTICLES.map((a) => ({
      title: a.title,
      subtitle: a.displayDate,
      category: "Journal",
      href: `/news/${a.slug}`,
      keywords: `${a.category} ${a.author} ${a.excerpt}`,
    }));
    const faculty = FACULTY.map((f) => ({
      title: f.name,
      subtitle: f.role,
      category: "Educator",
      href: "/faculty",
      keywords: `${f.department} ${f.bio}`,
    }));
    const events = SCHOOL_EVENTS.map((e) => ({
      title: e.title,
      subtitle: `${e.day} ${e.month} · ${e.time}`,
      category: "Event",
      href: "/events",
      keywords: `${e.category} ${e.location}`,
    }));
    const faqs = FAQ_ITEMS.map((q) => ({
      title: q.question,
      subtitle: q.category,
      category: "FAQ",
      href: "/faq",
      keywords: q.answer,
    }));
    return [...STATIC_PAGES, ...classes, ...news, ...events, ...faculty, ...faqs];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return STATIC_PAGES.slice(0, 8);
    return index
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q)
      )
      .slice(0, 9);
  }, [index, query]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const handleClose = () => {
    setQuery("");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh] sm:px-6"
          role="dialog"
          aria-modal="true"
          aria-label="Quick search"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={handleClose}
            className="absolute inset-0 bg-forest-deep/60"
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.99 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            className="relative z-10 w-full max-w-xl overflow-hidden border border-rule-strong bg-ivory-warm"
          >
            <div className="flex items-center gap-3 border-b border-rule px-5 py-4">
              <Search className="h-4 w-4 shrink-0 text-ink-subtle" aria-hidden="true" />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search classes, tuition, events, educators, FAQ..."
                className="w-full bg-transparent text-[15px] text-forest placeholder:text-ink-subtle/75 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close search"
                className="p-1 text-ink-muted hover:text-forest cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto divide-y divide-rule/70">
              {results.length === 0 ? (
                <p className="px-5 py-10 text-center text-sm text-ink-muted">
                  No results found for &ldquo;{query}&rdquo;. Try searching{" "}
                  <span className="font-medium text-forest">tuition</span>,{" "}
                  <span className="font-medium text-forest">Grade 1</span>, or{" "}
                  <span className="font-medium text-forest">open morning</span>.
                </p>
              ) : (
                results.map((item, idx) => (
                  <Link
                    key={`${item.href}-${item.title}-${idx}`}
                    href={item.href}
                    onClick={handleClose}
                    className="flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-ivory-muted"
                  >
                    <div className="min-w-0">
                      <span className="block truncate text-[14.5px] font-medium text-forest">
                        {item.title}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-ink-muted">
                        {item.subtitle}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-2.5">
                      <span className="type-eyebrow text-[10px] text-ink-subtle">
                        {item.category}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-ink-subtle" aria-hidden="true" />
                    </div>
                  </Link>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-rule bg-ivory px-5 py-2.5 text-[11px] text-ink-subtle">
              <span>Quick jump across The Willowbrook School</span>
              <span className="font-medium">ESC to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
