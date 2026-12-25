"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container, Dialog, Tabs } from "@/components/ui";
import { GALLERY_ITEMS } from "@/data/school";
import { cn } from "@/lib/cn";

const ALBUMS = [
  { id: "All", label: "All Plates" },
  { id: "Campus", label: "Campus" },
  { id: "Reading", label: "Reading" },
  { id: "Nature", label: "Nature" },
  { id: "Studios", label: "Studios" },
];

export function GalleryClient() {
  const [album, setAlbum] = useState("All");
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const items =
    album === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.album === album);

  const selected = selectedIdx !== null ? items[selectedIdx] ?? null : null;

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setSelectedIdx((i) => (i === null ? 0 : (i + 1) % items.length));
      } else if (e.key === "ArrowLeft") {
        setSelectedIdx((i) =>
          i === null ? 0 : (i - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIdx, items.length]);

  return (
    <section className="py-14 lg:py-20">
      <Container>
        <Tabs
          tabs={ALBUMS}
          activeId={album}
          onChange={(next) => {
            setAlbum(next);
            setSelectedIdx(null);
          }}
          layoutId="gallery-album-tabs"
          ariaLabel="Filter gallery by album"
          className="mb-10"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className="group flex flex-col text-left cursor-pointer"
            >
              <div
                className={cn(
                  "relative w-full overflow-hidden bg-ivory-muted",
                  item.aspect === "tall" ? "aspect-[3/4]" : "aspect-[4/3]"
                )}
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <span className="type-eyebrow mt-4 text-terracotta-text">
                {item.album}
              </span>
              <span className="font-display mt-1 text-xl text-forest group-hover:text-terracotta-text transition-colors">
                {item.title}
              </span>
              <span className="mt-1 text-xs leading-relaxed text-ink-muted">
                {item.caption}
              </span>
            </button>
          ))}
        </div>
      </Container>

      <Dialog
        open={Boolean(selected)}
        onClose={() => setSelectedIdx(null)}
        title={selected?.title ?? ""}
        description={selected?.caption}
        maxWidthClass="max-w-3xl"
        footer={
          selectedIdx !== null ? (
            <div className="flex w-full items-center justify-between">
              <span className="text-xs tabular-nums text-ink-muted">
                Plate {selectedIdx + 1} of {items.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous plate"
                  onClick={() =>
                    setSelectedIdx((selectedIdx - 1 + items.length) % items.length)
                  }
                  className="inline-flex h-10 w-10 items-center justify-center border border-rule-strong text-forest hover:border-forest cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next plate"
                  onClick={() => setSelectedIdx((selectedIdx + 1) % items.length)}
                  className="inline-flex h-10 w-10 items-center justify-center border border-rule-strong text-forest hover:border-forest cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : undefined
        }
      >
        {selected && (
          <div className="relative aspect-[4/3] w-full bg-forest-deep">
            <Image
              src={selected.image}
              alt={selected.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 720px"
              className="object-contain"
            />
          </div>
        )}
      </Dialog>
    </section>
  );
}
