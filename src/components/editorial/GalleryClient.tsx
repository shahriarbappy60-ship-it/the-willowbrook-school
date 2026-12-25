"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Container, Dialog, Tabs } from "@/components/ui";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/school";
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
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const items =
    album === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.album === album);

  return (
    <section className="py-16 lg:py-24">
      <Container>
        <Tabs
          tabs={ALBUMS}
          activeId={album}
          onChange={setAlbum}
          layoutId="gallery-album-tabs"
          ariaLabel="Filter gallery by album"
          className="mb-12"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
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
        onClose={() => setSelected(null)}
        title={selected?.title ?? ""}
        description={selected?.caption}
        maxWidthClass="max-w-3xl"
      >
        {selected && (
          <div className="relative aspect-[4/3] w-full bg-ivory-muted">
            <Image
              src={selected.image}
              alt={selected.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 720px"
              className="object-contain bg-forest-deep"
            />
          </div>
        )}
      </Dialog>
    </section>
  );
}
