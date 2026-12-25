import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

export type BadgeTone =
  | "neutral"
  | "sage"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "terracotta";

const toneStyles: Record<BadgeTone, string> = {
  neutral: "bg-ivory-muted text-ink-muted border-rule",
  sage: "bg-sage-soft text-forest border-sage",
  success: "bg-status-success-bg text-status-success border-status-success/20",
  warning: "bg-status-warning-bg text-status-warning border-status-warning/20",
  danger: "bg-status-danger-bg text-status-danger border-status-danger/20",
  info: "bg-status-info-bg text-status-info border-status-info/20",
  terracotta: "bg-terracotta-soft text-terracotta-text border-terracotta/30",
};

/**
 * Architectural status ledger badge — crisp corners, zero pill-clutter.
 */
export function StatusBadge({
  tone = "neutral",
  children,
  className,
}: {
  tone?: BadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[2px] border px-2 py-0.5 text-[11px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap",
        toneStyles[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function EditorialTag({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-block border border-rule-strong/80 px-2.5 py-1 text-[11px] font-medium tracking-[0.1em] uppercase text-ink-muted",
        className
      )}
    >
      {children}
    </span>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center border border-dashed border-rule-strong bg-ivory-warm px-6 py-14 text-center",
        className
      )}
    >
      {icon && (
        <div className="mb-4 text-ink-subtle" aria-hidden="true">
          {icon}
        </div>
      )}
      <h3 className="font-display text-xl text-forest">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
        {description}
      </p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function LoadingSkeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("animate-pulse rounded-[2px] bg-ivory-muted", className)}
    />
  );
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
  className,
}: {
  page: number;
  totalPages: number;
  onPageChange: (nextPage: number) => void;
  className?: string;
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1
  );

  return (
    <nav
      aria-label="Pagination"
      className={cn("flex items-center justify-between gap-4 border-t border-rule pt-5", className)}
    >
      <p className="text-[13px] text-ink-muted tabular-nums">
        Page <strong className="font-semibold text-forest">{page}</strong> of{" "}
        {totalPages}
      </p>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          aria-label="Previous page"
          className="inline-flex h-9 w-9 items-center justify-center border border-rule text-forest transition-colors hover:border-forest disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        {pages.map((p, idx) => {
          const prev = pages[idx - 1];
          const showEllipsis = prev !== undefined && p - prev > 1;
          return (
            <React.Fragment key={p}>
              {showEllipsis && (
                <span className="px-1.5 text-sm text-ink-subtle" aria-hidden="true">
                  …
                </span>
              )}
              <button
                type="button"
                aria-current={p === page ? "page" : undefined}
                onClick={() => onPageChange(p)}
                className={cn(
                  "inline-flex h-9 min-w-9 items-center justify-center border px-2.5 text-[13px] font-medium tabular-nums transition-colors cursor-pointer",
                  p === page
                    ? "border-forest bg-forest text-ivory"
                    : "border-rule text-forest hover:border-forest"
                )}
              >
                {p}
              </button>
            </React.Fragment>
          );
        })}
        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          aria-label="Next page"
          className="inline-flex h-9 w-9 items-center justify-center border border-rule text-forest transition-colors hover:border-forest disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </nav>
  );
}
