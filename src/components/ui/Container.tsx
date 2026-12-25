import React from "react";
import { cn } from "@/lib/cn";

export function Container({
  className,
  children,
  as: Tag = "div",
}: {
  className?: string;
  children: React.ReactNode;
  as?: "div" | "section" | "header" | "footer" | "main" | "article";
}) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14",
        className
      )}
    >
      {children}
    </Tag>
  );
}

export function Eyebrow({
  children,
  tone = "default",
  className,
}: {
  children: React.ReactNode;
  tone?: "default" | "accent" | "light" | "muted";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "type-eyebrow inline-flex items-center gap-2.5",
        tone === "default" && "text-forest",
        tone === "accent" && "text-terracotta-text",
        tone === "light" && "text-sage",
        tone === "muted" && "text-ink-muted",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "inline-block h-px w-5 shrink-0",
          tone === "accent"
            ? "bg-terracotta"
            : tone === "light"
              ? "bg-sage/60"
              : "bg-forest/45"
        )}
      />
      <span>{children}</span>
    </span>
  );
}

export function HairlineRule({
  tone = "default",
  className,
}: {
  tone?: "default" | "strong" | "dark";
  className?: string;
}) {
  return (
    <hr
      className={cn(
        "h-px w-full border-0",
        tone === "default" && "bg-rule",
        tone === "strong" && "bg-rule-strong",
        tone === "dark" && "bg-rule-dark",
        className
      )}
    />
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  tone = "default",
  align = "split",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  tone?: "default" | "light";
  align?: "split" | "stack" | "center";
  className?: string;
}) {
  const isLight = tone === "light";

  if (align === "center") {
    return (
      <div className={cn("mx-auto max-w-2xl text-center", className)}>
        {eyebrow && (
          <div className="mb-4 flex justify-center">
            <Eyebrow tone={isLight ? "light" : "accent"}>{eyebrow}</Eyebrow>
          </div>
        )}
        <h2
          className={cn(
            "type-display",
            isLight ? "text-ivory" : "text-forest"
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              "type-lead mt-5",
              isLight ? "text-sage/85" : "text-ink-muted"
            )}
          >
            {description}
          </p>
        )}
        {action && <div className="mt-7 flex justify-center">{action}</div>}
      </div>
    );
  }

  if (align === "stack") {
    return (
      <div className={cn("max-w-3xl", className)}>
        {eyebrow && (
          <Eyebrow tone={isLight ? "light" : "accent"} className="mb-4">
            {eyebrow}
          </Eyebrow>
        )}
        <h2
          className={cn(
            "type-display",
            isLight ? "text-ivory" : "text-forest"
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              "type-lead mt-5 max-w-2xl",
              isLight ? "text-sage/85" : "text-ink-muted"
            )}
          >
            {description}
          </p>
        )}
        {action && <div className="mt-7">{action}</div>}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "grid gap-6 md:grid-cols-12 md:items-end",
        className
      )}
    >
      <div className="md:col-span-7 lg:col-span-8">
        {eyebrow && (
          <Eyebrow tone={isLight ? "light" : "accent"} className="mb-4">
            {eyebrow}
          </Eyebrow>
        )}
        <h2
          className={cn(
            "type-display",
            isLight ? "text-ivory" : "text-forest"
          )}
        >
          {title}
        </h2>
      </div>
      <div className="flex flex-col items-start gap-5 md:col-span-5 md:items-end md:text-right lg:col-span-4">
        {description && (
          <p
            className={cn(
              "type-body max-w-md",
              isLight ? "text-sage/85" : "text-ink-muted"
            )}
          >
            {description}
          </p>
        )}
        {action}
      </div>
    </div>
  );
}
