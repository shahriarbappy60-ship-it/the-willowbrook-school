import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui";
import { cn } from "@/lib/cn";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  bengaliEcho,
  breadcrumbs,
  action,
  tone = "ivory",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  bengaliEcho?: string;
  breadcrumbs?: BreadcrumbItem[];
  action?: React.ReactNode;
  tone?: "ivory" | "sage" | "forest";
  className?: string;
}) {
  const isDark = tone === "forest";
  return (
    <section
      className={cn(
        "border-b pt-28 pb-16 lg:pt-36 lg:pb-24",
        tone === "ivory" && "border-rule bg-ivory text-forest",
        tone === "sage" && "border-forest/15 bg-sage text-forest",
        tone === "forest" && "border-rule-dark bg-forest text-ivory",
        className
      )}
    >
      <Container>
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-7">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs">
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <li key={crumb.label} className="inline-flex items-center gap-1.5">
                    {crumb.href && !isLast ? (
                      <Link
                        href={crumb.href}
                        className={cn(
                          "transition-colors",
                          isDark
                            ? "text-sage/70 hover:text-ivory"
                            : "text-ink-subtle hover:text-forest"
                        )}
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span
                        aria-current={isLast ? "page" : undefined}
                        className={cn(
                          "font-medium",
                          isDark ? "text-ivory" : "text-forest"
                        )}
                      >
                        {crumb.label}
                      </span>
                    )}
                    {!isLast && (
                      <ChevronRight
                        aria-hidden="true"
                        className={cn(
                          "h-3 w-3",
                          isDark ? "text-sage/45" : "text-ink-subtle/60"
                        )}
                      />
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            {eyebrow && (
              <Eyebrow
                tone={isDark ? "light" : "accent"}
                className="mb-4"
              >
                {eyebrow}
              </Eyebrow>
            )}
            <h1 className={cn("type-hero", isDark ? "text-ivory" : "text-forest")}>
              {title}
            </h1>
            {bengaliEcho && (
              <p
                lang="bn"
                className={cn(
                  "font-bengali-serif mt-4 text-lg sm:text-xl",
                  isDark ? "text-sage/85" : "text-ink-muted"
                )}
              >
                {bengaliEcho}
              </p>
            )}
          </div>
          {(description || action) && (
            <div className="flex flex-col items-start gap-5 lg:col-span-4 lg:pb-1">
              {description && (
                <p
                  className={cn(
                    "type-body max-w-md",
                    isDark ? "text-sage/80" : "text-ink-muted"
                  )}
                >
                  {description}
                </p>
              )}
              {action}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
