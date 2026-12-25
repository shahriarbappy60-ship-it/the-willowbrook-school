"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Search } from "lucide-react";
import { Container, EmptyState, Input, Tabs } from "@/components/ui";
import { FACULTY } from "@/data/school";

const DEPT_TABS = [
  { id: "All", label: "All Educators" },
  { id: "Leadership", label: "Leadership" },
  { id: "Early Years", label: "Early Years" },
  { id: "Academics", label: "Academics" },
  { id: "Arts & Wellbeing", label: "Arts & Wellbeing" },
];

export function FacultyDirectory() {
  const [dept, setDept] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FACULTY.filter((member) => {
      const matchDept = dept === "All" || member.department === dept;
      const matchQuery =
        !q ||
        member.name.toLowerCase().includes(q) ||
        member.role.toLowerCase().includes(q) ||
        member.bio.toLowerCase().includes(q);
      return matchDept && matchQuery;
    });
  }, [dept, query]);

  return (
    <section className="py-16 lg:py-24">
      <Container>
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Tabs
            tabs={DEPT_TABS}
            activeId={dept}
            onChange={setDept}
            layoutId="faculty-dept-tabs"
            ariaLabel="Filter faculty by department"
          />
          <div className="relative w-full lg:max-w-xs">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-subtle"
            />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search educator or role..."
              aria-label="Search faculty directory"
              className="pl-10"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="No educators match your search"
            description="Try selecting another department tab or clearing your search query."
          />
        ) : (
          <div className="grid border-t border-l border-rule md:grid-cols-2">
            {filtered.map((member) => (
              <article
                key={member.id}
                className="flex flex-col gap-6 border-r border-b border-rule bg-ivory-warm p-7 sm:flex-row lg:p-9"
              >
                {member.image ? (
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden bg-ivory-muted">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      sizes="96px"
                      className="object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center border border-forest/25 bg-ivory font-display text-2xl text-forest">
                    {member.initials}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="type-eyebrow text-terracotta-text">
                    {member.department} · {member.tenureYears} yrs
                  </p>
                  <h2 className="font-display mt-1.5 text-2xl text-forest">
                    {member.name}
                  </h2>
                  <p className="mt-0.5 text-sm font-medium text-ink-muted">
                    {member.role}
                  </p>
                  <p className="mt-3 text-[14px] leading-relaxed text-ink-muted">
                    {member.bio}
                  </p>
                  <p className="mt-4 text-xs text-ink-subtle">
                    {member.credentials}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
