"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container, Tabs } from "@/components/ui";
import { NEWS_ARTICLES } from "@/data/school";

const CATEGORIES = [
  { id: "All", label: "All Entries" },
  { id: "Journal", label: "Journal" },
  { id: "Academics", label: "Academics" },
  { id: "Campus", label: "Campus" },
  { id: "Community", label: "Community" },
];

export function NewsIndex() {
  const [cat, setCat] = useState("All");
  const filtered =
    cat === "All"
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter((a) => a.category === cat);

  return (
    <section className="py-16 lg:py-24">
      <Container>
        <Tabs
          tabs={CATEGORIES}
          activeId={cat}
          onChange={setCat}
          layoutId="news-category-tabs"
          ariaLabel="Filter news by category"
          className="mb-12"
        />
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <article key={article.slug} className="group flex flex-col">
              <Link href={`/news/${article.slug}`} className="block">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-ivory-muted">
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="type-eyebrow mt-5 text-terracotta-text">
                  {article.category} · {article.displayDate}
                </p>
                <h2 className="font-display mt-2 text-2xl leading-snug text-forest transition-colors group-hover:text-terracotta-text">
                  {article.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {article.excerpt}
                </p>
                <p className="mt-4 text-xs text-ink-subtle">
                  By {article.author} · {article.readTime}
                </p>
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
