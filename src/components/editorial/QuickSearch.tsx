"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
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

export function QuickSearch({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");

  const staticPages = useMemo<SearchEntry[]>(
    () => [
      {
        title: t.footer.about,
        subtitle: t.search.subtitles.about,
        category: t.search.categories.page,
        href: "/about",
        keywords: "history founded 2008 mission vision about পরিচিতি ইতিহাস",
      },
      {
        title: t.footer.philosophy,
        subtitle: t.search.subtitles.philosophy,
        category: t.search.categories.page,
        href: "/philosophy",
        keywords: "pedagogy inquiry philosophy শিক্ষাদর্শন",
      },
      {
        title: t.footer.leadership,
        subtitle: t.search.subtitles.leadership,
        category: t.search.categories.page,
        href: "/leadership",
        keywords: "principal nandita rahman head leadership অধ্যক্ষ",
      },
      {
        title: t.footer.faculty,
        subtitle: t.search.subtitles.faculty,
        category: t.search.categories.page,
        href: "/faculty",
        keywords: "teachers staff educators faculty শিক্ষক",
      },
      {
        title: t.footer.academics,
        subtitle: t.search.subtitles.academics,
        category: t.search.categories.page,
        href: "/academics",
        keywords: "curriculum classes subjects academics শিক্ষাক্রম শ্রেণি",
      },
      {
        title: t.footer.admissions,
        subtitle: t.search.subtitles.admissions,
        category: t.search.categories.admissions,
        href: "/admissions",
        keywords: "fees tuition apply documents requirements admissions ভর্তি ফি বেতন",
      },
      {
        title: t.footer.apply,
        subtitle: t.search.subtitles.apply,
        category: t.search.categories.admissions,
        href: "/admissions/apply",
        keywords: "application form enroll register apply আবেদন ফর্ম",
      },
      {
        title: t.footer.status,
        subtitle: t.search.subtitles.status,
        category: t.search.categories.admissions,
        href: "/admissions/status",
        keywords: "status reference track application অবস্থা যাচাই",
      },
      {
        title: t.footer.campusLife,
        subtitle: t.search.subtitles.campusLife,
        category: t.search.categories.page,
        href: "/campus-life",
        keywords: "hours schedule lunch dining care campus সময় রুটিন",
      },
      {
        title: t.footer.facilities,
        subtitle: t.search.subtitles.facilities,
        category: t.search.categories.page,
        href: "/facilities",
        keywords: "library garden atelier classroom facilities গ্রন্থাগার বাগান",
      },
      {
        title: t.footer.activities,
        subtitle: t.search.subtitles.activities,
        category: t.search.categories.page,
        href: "/activities",
        keywords: "clubs music art yoga athletics activities ক্লাব গান",
      },
      {
        title: t.footer.events,
        subtitle: t.search.subtitles.events,
        category: t.search.categories.page,
        href: "/events",
        keywords: "calendar dates open morning ics events অনুষ্ঠান পঞ্জিকা",
      },
      {
        title: t.footer.gallery,
        subtitle: t.search.subtitles.gallery,
        category: t.search.categories.page,
        href: "/gallery",
        keywords: "photos images pictures gallery ছবি গ্যালারি",
      },
      {
        title: t.footer.contact,
        subtitle: t.search.subtitles.contact,
        category: t.search.categories.page,
        href: "/contact",
        keywords: "address phone email visit tour map contact যোগাযোগ ফোন ঠিকানা সময়",
      },
      {
        title: t.footer.faq,
        subtitle: t.search.subtitles.faq,
        category: t.search.categories.page,
        href: "/faq",
        keywords: "questions help hours age faq প্রশ্ন সাহায্য",
      },
      {
        title: t.footer.portals,
        subtitle: t.search.subtitles.portals,
        category: t.search.categories.portal,
        href: "/login",
        keywords: "login portal parent teacher admin পোর্টাল লগইন",
      },
    ],
    [t]
  );

  const index = useMemo<SearchEntry[]>(() => {
    const classes = CLASS_PROGRAMS.map((c) => ({
      title: `${c.title} (${c.ageRange})`,
      subtitle: c.summary,
      category: t.search.categories.class,
      href: `/academics/${c.slug}`,
      keywords: `${c.stage} ${c.homeroomLead} ${c.tuitionAnnualDemo}`,
    }));
    const news = NEWS_ARTICLES.map((a) => ({
      title: a.title,
      subtitle: a.displayDate,
      category: t.search.categories.news,
      href: `/news/${a.slug}`,
      keywords: `${a.category} ${a.author} ${a.excerpt}`,
    }));
    const faculty = FACULTY.map((f) => ({
      title: f.name,
      subtitle: f.role,
      category: t.search.categories.educator,
      href: "/faculty",
      keywords: `${f.department} ${f.bio}`,
    }));
    const events = SCHOOL_EVENTS.map((e) => ({
      title: e.title,
      subtitle: `${e.day} ${e.month} · ${e.time}`,
      category: t.search.categories.event,
      href: "/events",
      keywords: `${e.category} ${e.location}`,
    }));
    const faqs = FAQ_ITEMS.map((q) => ({
      title: q.question,
      subtitle: q.category,
      category: t.search.categories.faq,
      href: "/faq",
      keywords: q.answer,
    }));
    return [...staticPages, ...classes, ...news, ...events, ...faculty, ...faqs];
  }, [staticPages, t]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return staticPages.slice(0, 7);
    return index
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q)
      )
      .slice(0, 9);
  }, [index, query, staticPages]);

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
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[10vh] sm:px-6 sm:pt-[12vh]"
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
                placeholder={t.search.placeholder}
                className="w-full bg-transparent text-[16px] text-forest placeholder:text-ink-subtle/75 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close search"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-ink-muted hover:text-forest cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {!query.trim() && (
              <div className="border-b border-rule/80 bg-ivory px-5 py-3">
                <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-subtle">
                  {t.search.popularLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  {t.search.shortcuts.map((sc) => (
                    <Link
                      key={sc.href}
                      href={sc.href}
                      onClick={handleClose}
                      className="rounded-[2px] border border-rule-strong bg-ivory-warm px-3 py-1.5 text-xs font-medium text-forest transition-colors hover:border-forest hover:bg-forest hover:text-ivory"
                    >
                      {sc.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="max-h-[52vh] overflow-y-auto divide-y divide-rule/70">
              {results.length === 0 ? (
                <p className="px-5 py-10 text-center text-sm text-ink-muted">
                  {t.search.emptyPrefix} &ldquo;{query}&rdquo;. {t.search.emptyHint}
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
              <span>{t.search.footerLeft}</span>
              <span className="font-medium">{t.search.footerRight}</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
