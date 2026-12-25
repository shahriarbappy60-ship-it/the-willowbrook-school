"use client";

import { useLanguage } from "./LanguageContext";
import { PAGE_COPY } from "./pages";
import {
  CLASS_PROGRAMS_BN,
  FACILITIES_BN,
  FACULTY_BN,
  FAQ_ITEMS_BN,
  GALLERY_ITEMS_BN,
  NEWS_ARTICLES_BN,
  PHILOSOPHY_PILLARS_BN,
  SCHOOL_EVENTS_BN,
  STUDENT_ACTIVITIES_BN,
} from "./content-bn";
import {
  CLASS_PROGRAMS,
  FACILITIES,
  FACULTY,
  FAQ_ITEMS,
  GALLERY_ITEMS,
  NEWS_ARTICLES,
  PHILOSOPHY_PILLARS,
  SCHOOL_EVENTS,
  STUDENT_ACTIVITIES,
} from "@/data/school";

export function usePageCopy() {
  const { lang } = useLanguage();
  return PAGE_COPY[lang];
}

export function useLocalizedData() {
  const { lang } = useLanguage();
  const isBn = lang === "bn";

  const classes = CLASS_PROGRAMS.map((c) => {
    const bn = isBn ? CLASS_PROGRAMS_BN[c.slug] : undefined;
    return {
      ...c,
      stageLabel: bn?.stageLabel ?? c.stage,
      title: bn?.title ?? c.title,
      ageRange: bn?.ageRange ?? c.ageRange,
      sections: bn?.sections ?? c.sections,
      summary: bn?.summary ?? c.summary,
      editorialIntro: bn?.editorialIntro ?? c.editorialIntro,
      imageAlt: bn?.imageAlt ?? c.imageAlt,
      dailyRhythm: bn?.dailyRhythm ?? c.dailyRhythm,
      subjects: bn?.subjects ?? c.subjects,
      outcomes: bn?.outcomes ?? c.outcomes,
      homeroomLead: bn?.homeroomLead ?? c.homeroomLead,
      tuitionAnnualDemo: bn?.tuitionAnnualDemo ?? c.tuitionAnnualDemo,
    };
  });

  const faculty = FACULTY.map((f) => {
    const bn = isBn ? FACULTY_BN[f.id] : undefined;
    return {
      ...f,
      name: bn?.name ?? f.name,
      role: bn?.role ?? f.role,
      departmentLabel: bn?.departmentLabel ?? f.department,
      credentials: bn?.credentials ?? f.credentials,
      bio: bn?.bio ?? f.bio,
      quote: bn?.quote ?? f.quote,
    };
  });

  const news = NEWS_ARTICLES.map((a) => {
    const bn = isBn ? NEWS_ARTICLES_BN[a.slug] : undefined;
    return {
      ...a,
      categoryLabel: bn?.categoryLabel ?? a.category,
      title: bn?.title ?? a.title,
      displayDate: bn?.displayDate ?? a.displayDate,
      readTime: bn?.readTime ?? a.readTime,
      author: bn?.author ?? a.author,
      excerpt: bn?.excerpt ?? a.excerpt,
      imageAlt: bn?.imageAlt ?? a.imageAlt,
      body: bn?.body ?? a.body,
    };
  });

  const events = SCHOOL_EVENTS.map((e) => {
    const bn = isBn ? SCHOOL_EVENTS_BN[e.id] : undefined;
    return {
      ...e,
      title: bn?.title ?? e.title,
      categoryLabel: bn?.categoryLabel ?? e.category,
      day: bn?.day ?? e.day,
      month: bn?.month ?? e.month,
      time: bn?.time ?? e.time,
      location: bn?.location ?? e.location,
      audience: bn?.audience ?? e.audience,
      description: bn?.description ?? e.description,
    };
  });

  const gallery = GALLERY_ITEMS.map((g) => {
    const bn = isBn ? GALLERY_ITEMS_BN[g.id] : undefined;
    return {
      ...g,
      title: bn?.title ?? g.title,
      albumLabel: bn?.albumLabel ?? g.album,
      caption: bn?.caption ?? g.caption,
      imageAlt: bn?.imageAlt ?? g.imageAlt,
    };
  });

  const facilities = FACILITIES.map((fac) => {
    const bn = isBn ? FACILITIES_BN[fac.image] : undefined;
    return {
      ...fac,
      title: bn?.title ?? fac.title,
      category: bn?.category ?? fac.category,
      description: bn?.description ?? fac.description,
      imageAlt: bn?.imageAlt ?? fac.imageAlt,
    };
  });

  const activities = isBn ? STUDENT_ACTIVITIES_BN : STUDENT_ACTIVITIES;

  const faqs = FAQ_ITEMS.map((q) => {
    const bn = isBn ? FAQ_ITEMS_BN[q.id] : undefined;
    return {
      ...q,
      categoryLabel: bn?.categoryLabel ?? q.category,
      question: bn?.question ?? q.question,
      answer: bn?.answer ?? q.answer,
    };
  });

  const pillars = PHILOSOPHY_PILLARS.map((p, idx) => {
    const bn = isBn ? PHILOSOPHY_PILLARS_BN[idx] : undefined;
    return {
      ...p,
      numeral: bn?.numeral ?? p.numeral,
      title: bn?.title ?? p.title,
      description: bn?.description ?? p.description,
    };
  });

  return {
    lang,
    isBn,
    classes,
    faculty,
    news,
    events,
    gallery,
    facilities,
    activities,
    faqs,
    pillars,
  };
}
