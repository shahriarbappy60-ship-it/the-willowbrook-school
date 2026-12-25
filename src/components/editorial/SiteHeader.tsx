"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Search, X } from "lucide-react";
import { WillowbrookWordmark } from "@/components/brand/WillowbrookMarks";
import { ButtonLink, Container } from "@/components/ui";
import { QuickSearch } from "@/components/editorial/QuickSearch";
import { LanguageToggle } from "@/components/editorial/LanguageToggle";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { cn } from "@/lib/cn";
import { EASE_EDITORIAL } from "@/lib/motion";

export function SiteHeader({ overlayHero = false }: { overlayHero?: boolean }) {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isOverlay = overlayHero && !scrolled && !mobileOpen;

  const links = [
    { label: t.nav.about, href: "/about" },
    { label: t.nav.academics, href: "/academics" },
    { label: t.nav.admissions, href: "/admissions" },
    { label: t.nav.campus, href: "/campus-life" },
    { label: t.nav.news, href: "/news" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 right-0 left-0 z-40 transition-colors duration-300 no-print",
          isOverlay
            ? "border-b border-ivory/15 bg-forest-deep/35 text-ivory"
            : "border-b border-rule bg-ivory/98 text-forest"
        )}
      >
        <Container className="flex h-[70px] items-center justify-between gap-4 lg:h-[74px]">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            aria-label="The Willowbrook School"
            className="shrink-0"
          >
            <WillowbrookWordmark tone={isOverlay ? "light" : "dark"} compact />
          </Link>

          {/* Ultra-clean 5 direct links — zero chevrons, zero clutter */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex lg:items-center lg:gap-9"
          >
            {links.map((link) => {
              const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "py-1 text-[13.5px] font-medium transition-colors whitespace-nowrap",
                    isOverlay
                      ? active
                        ? "text-ivory underline underline-offset-8 decoration-ivory/70"
                        : "text-ivory/85 hover:text-ivory"
                      : active
                        ? "text-forest underline underline-offset-8 decoration-terracotta"
                        : "text-ink-muted hover:text-forest"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Minimal Right Controls */}
          <div className="hidden lg:flex lg:items-center lg:gap-3">
            <LanguageToggle tone={isOverlay ? "light" : "dark"} compact />
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={`${t.nav.search} (Ctrl+K)`}
              className={cn(
                "inline-flex h-[34px] w-[34px] items-center justify-center rounded-[2px] border transition-colors cursor-pointer",
                isOverlay
                  ? "border-ivory/30 text-ivory/90 hover:border-ivory"
                  : "border-rule-strong text-ink-muted hover:border-forest hover:text-forest"
              )}
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <ButtonLink
              href="/admissions/apply"
              variant={isOverlay ? "outlineDark" : "primary"}
              size="sm"
            >
              {t.nav.apply}
            </ButtonLink>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={t.nav.search}
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-[2px] border transition-colors cursor-pointer",
                isOverlay
                  ? "border-ivory/35 text-ivory"
                  : "border-rule-strong text-forest"
              )}
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={mobileOpen}
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-[2px] border transition-colors cursor-pointer",
                isOverlay
                  ? "border-ivory/35 text-ivory"
                  : "border-rule-strong text-forest"
              )}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </Container>
      </header>

      {/* Simple Calm Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            className="fixed inset-0 top-[70px] z-30 overflow-y-auto bg-ivory lg:hidden no-print"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <Container className="flex min-h-full flex-col justify-between py-6">
              <div>
                <div className="mb-4 flex items-center justify-between border-b border-rule pb-4">
                  <span className="text-xs font-medium uppercase tracking-[0.12em] text-ink-subtle">
                    {t.nav.languageLabel}
                  </span>
                  <LanguageToggle tone="dark" />
                </div>

                <nav className="divide-y divide-rule">
                  {links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[56px] items-center font-display text-2xl text-forest hover:text-terracotta-text"
                    >
                      {link.label}
                    </Link>
                  ))}
                  <Link
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[56px] items-center font-display text-2xl text-forest hover:text-terracotta-text"
                  >
                    {t.footer.contact}
                  </Link>
                </nav>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 border-t border-rule pt-6">
                <ButtonLink
                  href="/admissions/apply"
                  variant="primary"
                  onClick={() => setMobileOpen(false)}
                  className="w-full"
                >
                  {t.nav.apply}
                </ButtonLink>
                <ButtonLink
                  href="/login"
                  variant="secondary"
                  onClick={() => setMobileOpen(false)}
                  className="w-full"
                >
                  {t.nav.portals}
                </ButtonLink>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>

      <QuickSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
