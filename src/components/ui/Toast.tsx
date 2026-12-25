"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, AlertCircle, Info, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { EASE_EDITORIAL } from "@/lib/motion";

export type ToastTone = "success" | "error" | "info" | "warning";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  tone?: ToastTone;
}

interface ToastContextValue {
  toast: (item: Omit<ToastItem, "id">) => void;
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback(
    (item: Omit<ToastItem, "id">) => {
      const id = `t_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      setItems((prev) => [...prev.slice(-3), { ...item, id }]);
      window.setTimeout(() => {
        dismiss(id);
      }, 4800);
    },
    [dismiss]
  );

  return (
    <ToastContext.Provider value={{ toast, dismiss }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed right-5 bottom-5 z-50 flex w-[min(380px,calc(100vw-2.5rem))] flex-col gap-2.5"
      >
        <AnimatePresence initial={false}>
          {items.map((item) => {
            const tone = item.tone ?? "info";
            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                role="status"
                className={cn(
                  "pointer-events-auto flex items-start gap-3 border bg-ivory-warm px-4 py-3.5 text-charcoal",
                  tone === "success" && "border-status-success/35",
                  tone === "error" && "border-status-danger/40",
                  tone === "warning" && "border-status-warning/40",
                  tone === "info" && "border-rule-strong"
                )}
              >
                <span className="mt-0.5 shrink-0" aria-hidden="true">
                  {tone === "success" && (
                    <Check className="h-4 w-4 text-status-success" />
                  )}
                  {tone === "error" && (
                    <AlertCircle className="h-4 w-4 text-status-danger" />
                  )}
                  {tone === "warning" && (
                    <AlertCircle className="h-4 w-4 text-status-warning" />
                  )}
                  {tone === "info" && (
                    <Info className="h-4 w-4 text-forest" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-forest">{item.title}</p>
                  {item.description && (
                    <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => dismiss(item.id)}
                  aria-label="Dismiss notification"
                  className="shrink-0 p-0.5 text-ink-subtle transition-colors hover:text-forest"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return ctx;
}
