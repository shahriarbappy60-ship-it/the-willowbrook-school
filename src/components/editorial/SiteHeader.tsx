"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Search, X } from "lucide-react";
import { WillowbrookCrest, WillowbrookWordmark } from "@/components/brand/WillowbrookMarks";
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
    {
      label: t.nav.about,
      href: "/about",
      match: ["/about", "/philosophy", "/leadership", "/faculty"],
    },
    { label: t.nav.academics, href: "/academics", match: ["/academics"] },
    { label: t.nav.admissions, href: "/admissions", match: ["/admissions"] },
    {
      label: t.nav.campus,
      href: "/campus-life",
      match: ["/campus-life", "/facilities", "/activities", "/gallery", "/events"],
    },
    { label: t.nav.news, href: "/news", match: ["/news"] },
    { label: t.nav.contact, href: "/contact", match: ["/contact"] },
  ];

  const isNavActive = (match: string[]) =>
    match.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));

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
            ? "border-[var(--m-green)] bg-[var(--m-green)] text-white lg:border-ivory/15 lg:bg-forest-deep/45 lg:text-ivory lg:backdrop-blur-[2px]"
            : "border-[var(--m-green)] bg-[var(--m-green)] text-white lg:border-rule lg:bg-ivory/98 lg:text-forest lg:backdrop-blur-[2px]"
        )}
      >
        <Container className="flex h-[68px] items-center justify-between gap-2 sm:gap-4 lg:h-[74px]">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            aria-label="The Willowbrook School"
            className="shrink-0"
          >
            {/* Mobile crest and wordmark on the deep-green header */}
            <span className="inline-flex items-center gap-2.5 text-white lg:hidden">
              <WillowbrookCrest size={36} className="text-[var(--m-cream)]" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-[17px] tracking-[-0.02em]">The Willowbrook</span>
                <span className="mt-1 text-[8px] font-semibold uppercase tracking-[0.24em] text-white/70">School</span>
              </span>
            </span>
            {/* Desktop adapts over full-bleed hero */}
            <WillowbrookWordmark
              tone={isDesktopOverlay ? "light" : "dark"}
              compact
              className="hidden lg:inline-flex"
            />
          </Link>

          {/* Desktop: 6 calm, clear direct links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex lg:items-center lg:gap-7 xl:gap-8"
          >
            {links.map((link) => {
              const active = isNavActive(link.match);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "py-1 text-[13.5px] font-medium transition-colors whitespace-nowrap",
                    isDesktopOverlay
                      ? active
                        ? "text-ivory underline underline-offset-8 decoration-ivory/80"
                        : "text-ivory/88 hover:text-ivory"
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
          <div className="hidden lg:flex lg:items-center lg:gap-2.5">
            <LanguageToggle tone={isDesktopOverlay ? "light" : "dark"} compact />
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={`${t.nav.search} (Ctrl+K)`}
              className={cn(
                "inline-flex h-[34px] items-center justify-center gap-2 rounded-[2px] border px-2.5 xl:px-3 text-[12.5px] font-medium transition-colors cursor-pointer whitespace-nowrap",
                isDesktopOverlay
                  ? "border-ivory/35 text-ivory/92 hover:border-ivory hover:bg-ivory/10"
                  : "border-rule-strong text-ink-muted hover:border-forest hover:text-forest"
              )}
            >
              <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden xl:inline">{t.nav.search}</span>
            </button>
            <ButtonLink
              href="/admissions/apply"
              variant={isDesktopOverlay ? "outlineDark" : "primary"}
              size="sm"
            >
              {t.nav.apply}
            </ButtonLink>
          </div>

          {/* Mobile language and menu controls */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <LanguageToggle tone="light" compact className="mr-0.5 [&_button]:min-h-11" />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center text-white transition-colors hover:text-[var(--m-peach)] cursor-pointer"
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
            className="fixed inset-0 top-[68px] z-30 overflow-y-auto bg-[var(--m-cream)] text-[var(--m-green)] lg:hidden no-print"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <Container className="flex min-h-full flex-col justify-between py-6">
              <div>
                <button type="button" onClick={() => { setMobileOpen(false); setSearchOpen(true); }} className="mb-5 flex min-h-12 w-full items-center gap-3 border border-[var(--m-green)]/20 bg-white px-4 text-sm text-[var(--m-green)]" aria-label={t.nav.search}>
                  <Search className="h-4 w-4" />{t.nav.search}
                </button>
                <div className="mb-4 flex items-center justify-between border-b border-rule pb-4">
                  <span className="text-xs font-medium uppercase tracking-[0.12em] text-ink-subtle">
                    {t.nav.languageLabel}
                  </span>
                  <LanguageToggle tone="dark" />
                </div>

                <nav aria-label="Mobile primary navigation" className="divide-y divide-rule">
                  {links.map((link) => {
                    const active = isNavActive(link.match);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex min-h-[56px] items-center justify-between font-display text-2xl transition-colors",
                          active
                            ? "text-terracotta-text"
                            : "text-forest hover:text-terracotta-text"
                        )}
                      >
                        <span>{link.label}</span>
                        {active && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-terracotta-text"
                          />
                        )}
                      </Link>
                    );
                  })}
                </nav>

                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-rule pt-5 text-sm text-ink-muted">
                  <Link
                    href="/admissions/status"
                    onClick={() => setMobileOpen(false)}
                    className="py-1 hover:text-forest"
                  >
                    {t.footer.status}
                  </Link>
                  <Link
                    href="/faq"
                    onClick={() => setMobileOpen(false)}
                    className="py-1 hover:text-forest"
                  >
                    {t.footer.faq}
                  </Link>
                  <Link
                    href="/events"
                    onClick={() => setMobileOpen(false)}
                    className="py-1 hover:text-forest"
                  >
                    {t.footer.events}
                  </Link>
                </div>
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
