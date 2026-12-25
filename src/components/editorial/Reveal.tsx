"use client";

import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { DURATION, EASE_EDITORIAL, VIEWPORT_ONCE } from "@/lib/motion";

export function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: DURATION.normal,
        delay,
        ease: EASE_EDITORIAL,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function RuleDraw({
  tone = "default",
  delay = 0,
  className,
}: {
  tone?: "default" | "strong" | "dark";
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.75, delay, ease: EASE_EDITORIAL }}
      className={cn(
        "h-px w-full origin-left",
        tone === "default" && "bg-rule",
        tone === "strong" && "bg-rule-strong",
        tone === "dark" && "bg-rule-dark",
        className
      )}
      aria-hidden="true"
    />
  );
}

export function ImageReveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0.01, scale: 1.035 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: DURATION.slow, delay, ease: EASE_EDITORIAL }}
      className={cn("overflow-hidden", className)}
    >
      {children}
    </motion.div>
  );
}
