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

  // Overlay only on desktop full-bleed hero; mobile always uses serene crisp Ivory bar
  const isDesktopOverlay = overlayHero && !scrolled && !mobileOpen;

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
          "fixed top-0 right-0 left-0 z-40 transition-colors duration-300 no-print border-b",
          isDesktopOverlay
            ? "border-rule bg-ivory/98 text-forest lg:border-ivory/15 lg:bg-forest-deep/35 lg:text-ivory"
            : "border-rule bg-ivory/98 text-forest"
        )}
      >
        <Container className="flex h-[68px] items-center justify-between gap-4 lg:h-[74px]">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            aria-label="The Willowbrook School"
            className="shrink-0"
          >
            {/* Mobile always dark on crisp ivory bar */}
            <WillowbrookWordmark tone="dark" compact className="lg:hidden" />
            {/* Desktop adapts over full-bleed hero */}
            <WillowbrookWordmark
              tone={isDesktopOverlay ? "light" : "dark"}
              compact
              className="hidden lg:inline-flex"
            />
          </Link>

          {/* Desktop: 5 calm direct links */}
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
                    isDesktopOverlay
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

          {/* Desktop Right Controls */}
          <div className="hidden lg:flex lg:items-center lg:gap-3">
            <LanguageToggle tone={isDesktopOverlay ? "light" : "dark"} compact />
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={`${t.nav.search} (Ctrl+K)`}
              className={cn(
                "inline-flex h-[34px] w-[34px] items-center justify-center rounded-[2px] border transition-colors cursor-pointer",
                isDesktopOverlay
                  ? "border-ivory/30 text-ivory/90 hover:border-ivory"
                  : "border-rule-strong text-ink-muted hover:border-forest hover:text-forest"
              )}
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <ButtonLink
              href="/admissions/apply"
              variant={isDesktopOverlay ? "outlineDark" : "primary"}
              size="sm"
            >
              {t.nav.apply}
            </ButtonLink>
          </div>

          {/* Mobile Controls — airy unboxed editorial icons */}
          <div className="flex items-center gap-1 lg:hidden">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={t.nav.search}
              className="inline-flex h-11 w-11 items-center justify-center text-forest transition-colors hover:text-terracotta-text cursor-pointer"
            >
              <Search className="h-[19px] w-[19px] stroke-[1.6]" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center text-forest transition-colors hover:text-terracotta-text cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5 stroke-[1.6]" />
              ) : (
                <Menu className="h-5 w-5 stroke-[1.6]" />
              )}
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
            className="fixed inset-0 top-[68px] z-30 overflow-y-auto bg-ivory lg:hidden no-print"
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
