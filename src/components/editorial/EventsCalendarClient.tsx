"use client";

import React, { useState } from "react";
import { CalendarPlus, Clock, MapPin, Users } from "lucide-react";
import { Button, Container, EditorialTag, Tabs } from "@/components/ui";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { useLocalizedData, usePageCopy } from "@/lib/i18n/useLocalizedData";
import { SCHOOL, SCHOOL_EVENTS } from "@/data/school";

function downloadIcs(id: string) {
  const evt = SCHOOL_EVENTS.find((e) => e.id === id);
  if (!evt) return;
  const cleanDate = evt.dateIso.replace(/-/g, "");
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//The Willowbrook School//Calendar//EN",
    "BEGIN:VEVENT",
    `UID:${evt.id}@willowbrook.edu.example`,
    `DTSTART:${cleanDate}T090000`,
    `DTEND:${cleanDate}T110000`,
    `SUMMARY:${evt.title}`,
    `DESCRIPTION:${evt.description}`,
    `LOCATION:${evt.location}, ${SCHOOL.address.line1}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${evt.id}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function EventsCalendarClient() {
  const { t } = useLanguage();
  const copy = usePageCopy();
  const { events } = useLocalizedData();
  const [cat, setCat] = useState("All");
  const visible =
    cat === "All" ? events : events.filter((e) => e.category === cat);

  return (
    <section className="py-16 lg:py-24">
      <Container>
        <Tabs
          tabs={[...copy.events.tabs]}
          activeId={cat}
          onChange={setCat}
          layoutId="events-category-tabs"
          ariaLabel="Filter events by category"
          className="mb-10"
        />

        <div className="divide-y divide-rule border-t border-b border-rule">
          {visible.map((evt) => (
            <article
              key={evt.id}
              className="grid gap-6 py-8 md:grid-cols-12 md:items-start"
            >
              <div className="flex items-baseline gap-2.5 md:col-span-2">
                <span className="font-display text-5xl leading-none tabular-nums text-forest">
                  {evt.day}
                </span>
                <span className="type-eyebrow text-terracotta-text">
                  {evt.month}
                </span>
              </div>
              <div className="space-y-2 md:col-span-6">
                <EditorialTag>{evt.categoryLabel}</EditorialTag>
                <h2 className="font-display pt-1 text-2xl text-forest lg:text-3xl">
                  {evt.title}
                </h2>
                <p className="type-body text-ink-muted">{evt.description}</p>
              </div>
              <div className="space-y-2 text-sm text-ink-muted md:col-span-4 md:pl-4">
                <p className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-ink-subtle" aria-hidden="true" />
                  <span className="tabular-nums">{evt.time}</span>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-ink-subtle" aria-hidden="true" />
                  <span>{evt.location}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-ink-subtle" aria-hidden="true" />
                  <span>{evt.audience}</span>
                </p>
                <div className="pt-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => downloadIcs(evt.id)}
                  >
                    <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.common.addToCalendar}
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
