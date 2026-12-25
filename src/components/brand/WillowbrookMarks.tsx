import { cn } from "@/lib/cn";

interface CrestProps {
  className?: string;
  size?: number;
  title?: string;
}

/**
 * Architectural monoline crest for The Willowbrook School.
 * Evokes a quiet arched courtyard framing cascading willow branches over an open leaf/book.
 */
export function WillowbrookCrest({
  className,
  size = 40,
  title = "The Willowbrook School Crest",
}: CrestProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      role="img"
      aria-label={title}
    >
      {/* Subtle architectural outer arch */}
      <path
        d="M8 40V22C8 13.163 15.163 6 24 6C32.837 6 40 13.163 40 22V40"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
      />
      {/* Baseline ground rule */}
      <line x1="6" y1="40" x2="42" y2="40" stroke="currentColor" strokeWidth="1.25" />
      {/* Inner courtyard willow stem & cascading canopy */}
      <path
        d="M24 12V36"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M24 14C19.5 15.5 15.5 19.5 14.5 26"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M24 14C28.5 15.5 32.5 19.5 33.5 26"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M24 18C20.5 19.8 18.2 23.2 17.5 29"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M24 18C27.5 19.8 29.8 23.2 30.5 29"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Subtle root / open book base motif */}
      <path
        d="M15 36.5C18.5 34.5 21.5 34.5 24 36.5C26.5 34.5 29.5 34.5 33 36.5"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {/* Tiny terracotta/accent dew point represented cleanly with currentColor or overridden */}
      <circle cx="24" cy="10.5" r="1.15" fill="currentColor" />
    </svg>
  );
}

interface WordmarkProps {
  tone?: "dark" | "light";
  showBengali?: boolean;
  compact?: boolean;
  className?: string;
}

export function WillowbrookWordmark({
  tone = "dark",
  showBengali = false,
  compact = false,
  className,
}: WordmarkProps) {
  const isLight = tone === "light";
  return (
    <span className={cn("inline-flex items-center gap-3 select-none", className)}>
      <WillowbrookCrest
        size={compact ? 30 : 36}
        className={isLight ? "text-ivory" : "text-forest"}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display tracking-[0.04em] uppercase whitespace-nowrap",
            compact ? "text-[14.5px]" : "text-[17px]",
            isLight ? "text-ivory" : "text-forest"
          )}
        >
          The Willowbrook
        </span>
        <span
          className={cn(
            "mt-1 flex items-center gap-2 text-[9.5px] font-medium tracking-[0.26em] uppercase",
            isLight ? "text-sage/85" : "text-ink-muted"
          )}
        >
          <span>School</span>
          {showBengali && (
            <>
              <span aria-hidden="true" className="opacity-45">
                ·
              </span>
              <span
                lang="bn"
                className="font-bengali-serif text-[10.5px] font-normal tracking-normal normal-case"
              >
                উইলোব্রুক স্কুল
              </span>
            </>
          )}
        </span>
      </span>
    </span>
  );
}

/**
 * Honest fictional-demo disclaimer used in portals, footer, and docs.
 */
export function DemoDisclaimerStrip({
  tone = "subtle",
  className,
}: {
  tone?: "subtle" | "dark";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "text-xs leading-relaxed",
        tone === "dark"
          ? "border-t border-rule-dark text-sage/75"
          : "border-b border-rule bg-ivory-muted text-ink-muted",
        className
      )}
    >
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-5 py-2.5 sm:px-8 lg:px-14">
        <p>
          <strong
            className={cn(
              "font-semibold",
              tone === "dark" ? "text-ivory" : "text-forest"
            )}
          >
            Fictional Demo Concept:
          </strong>{" "}
          The Willowbrook School, all profiles, statistics, addresses, testimonials, and records are invented for portfolio demonstration.
        </p>
        <span
          lang="bn"
          className={cn(
            "font-bengali-sans text-[11px]",
            tone === "dark" ? "text-sage/70" : "text-ink-subtle"
          )}
        >
          কাল্পনিক প্রদর্শনী প্রকল্প
        </span>
      </div>
    </div>
  );
}
