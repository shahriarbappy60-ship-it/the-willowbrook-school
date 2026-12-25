/**
 * Motion language for The Willowbrook School.
 * Restrained, calm, architectural easing — inspired by turning thick archival paper.
 */

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;
export const EASE_QUICK = [0.25, 0.46, 0.45, 0.94] as const;

export const DURATION = {
  micro: 0.18,
  fast: 0.28,
  normal: 0.55,
  slow: 0.8,
  reveal: 0.9,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: "some" as const,
};

export const SPRING_TABS = {
  type: "spring" as const,
  stiffness: 420,
  damping: 36,
  mass: 0.8,
};
