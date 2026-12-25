"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, Search, X, ArrowUpRight } from "lucide-react";
import { WillowbrookWordmark } from "@/components/brand/WillowbrookMarks";
import { ButtonLink, Container } from "@/components/ui";
import { QuickSearch } from "@/components/editorial/QuickSearch";
import { LanguageToggle } from "@/components/editorial/LanguageToggle";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { cn } from "@/lib/cn";
import { EASE_EDITORIAL } from "@/lib/motion";

export function SiteHeader({ overlayHero = false }: { overlayHero?: boolean }) {
  const pathname = usePathname();
  const { lang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>("about");
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const isOverlay = overlayHero && !scrolled && !mobileOpen && !openMenu;

  const navGroups = [
    {
      id: "about",
      label: t.nav.about,
      href: "/about",
      children: [
        { ...t.nav.children.aboutSchool, href: "/about" },
        { ...t.nav.children.philosophy, href: "/philosophy" },
        { ...t.nav.children.leadership, href: "/leadership" },
        { ...t.nav.children.faculty, href: "/faculty" },
      ],
    },
    {
      id: "academics",
      label: t.nav.academics,
      href: "/academics",
      children: [
        { ...t.nav.children.academicsOverview, href: "/academics" },
        { ...t.nav.children.earlyYears, href: "/academics/seedlings" },
        { ...t.nav.children.lowerPrimary, href: "/academics/grade-1" },
        { ...t.nav.children.upperPrimary, href: "/academics/grade-5" },
      ],
    },
    {
      id: "campus",
      label: t.nav.campus,
      href: "/campus-life",
      children: [
        { ...t.nav.children.campusLife, href: "/campus-life" },
        { ...t.nav.children.facilities, href: "/facilities" },
        { ...t.nav.children.activities, href: "/activities" },
        { ...t.nav.children.gallery, href: "/gallery" },
      ],
    },
    {
      id: "admissions",
      label: t.nav.admissions,
      href: "/admissions",
      children: [
        { ...t.nav.children.admissionsOverview, href: "/admissions" },
        { ...t.nav.children.applyOnline, href: "/admissions/apply" },
        { ...t.nav.children.appStatus, href: "/admissions/status" },
        { ...t.nav.children.faq, href: "/faq" },
        { ...t.nav.children.contact, href: "/contact" },
      ],
    },
    {
      id: "journal",
      label: t.nav.journal,
      href: "/news",
      children: [
        { ...t.nav.children.news, href: "/news" },
        { ...t.nav.children.events, href: "/events" },
      ],
    },
  ];

  const scheduleClose = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setOpenMenu(null), 150);
  };

  const openGroup = (id: string) => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setOpenMenu(id);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        return;
      }
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKey);
    };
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
        ref={navRef}
        className={cn(
          "fixed top-0 right-0 left-0 z-40 transition-colors duration-300 no-print",
          isOverlay
            ? "border-b border-ivory/15 bg-forest-deep/40 text-ivory"
            : "border-b border-rule bg-ivory/98 text-forest"
        )}
      >
        <Container className="flex h-[72px] items-center justify-between gap-3 lg:h-[76px]">
          <Link
            href="/"
            onClick={() => {
              setMobileOpen(false);
              setOpenMenu(null);
            }}
            aria-label="The Willowbrook School — Home"
            className="shrink-0"
          >
            <WillowbrookWordmark
              tone={isOverlay ? "light" : "dark"}
              compact
              className="lg:hidden"
            />
            <WillowbrookWordmark
              tone={isOverlay ? "light" : "dark"}
              className="hidden lg:inline-flex"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex lg:items-center lg:gap-5 xl:gap-7"
          >
            {navGroups.map((group) => {
              const isOpen = openMenu === group.id;
              const isActive =
                pathname === group.href ||
                group.children.some((c) => pathname.startsWith(c.href));

              return (
                <div
                  key={group.id}
                  className="relative"
                  onMouseEnter={() => openGroup(group.id)}
                  onMouseLeave={scheduleClose}
                >
                  <div className="inline-flex items-center gap-0.5">
                    <Link
                      href={group.href}
                      onClick={() => setOpenMenu(null)}
                      className={cn(
                        "py-2 text-[13.5px] font-medium tracking-[0.01em] transition-colors whitespace-nowrap",
                        isOverlay
                          ? "text-ivory/92 hover:text-ivory"
                          : isActive
                            ? "text-terracotta-text"
                            : "text-forest/88 hover:text-forest"
                      )}
                    >
                      {group.label}
                    </Link>
                    <button
                      type="button"
                      aria-label={`Toggle ${group.label} menu`}
                      aria-expanded={isOpen}
                      onClick={() => setOpenMenu(isOpen ? null : group.id)}
                      className={cn(
                        "p-1 transition-colors cursor-pointer",
                        isOverlay
                          ? "text-ivory/75 hover:text-ivory"
                          : "text-forest/55 hover:text-forest"
                      )}
                    >
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-200",
                          isOpen && "rotate-180"
                        )}
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.16, ease: EASE_EDITORIAL }}
                        className="absolute top-full left-0 w-72 pt-2"
                      >
                        <div className="border border-rule bg-ivory-warm p-2 text-charcoal">
                          {group.children.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setOpenMenu(null)}
                              className="block border-b border-rule/60 px-3.5 py-2.5 last:border-b-0 transition-colors hover:bg-ivory-muted"
                            >
                              <span className="block text-[13.5px] font-medium text-forest">
                                {item.label}
                              </span>
                              <span className="mt-0.5 block text-[12px] text-ink-muted">
                                {item.desc}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Desktop Right Actions + EN/বাংলা Switcher */}
          <div className="hidden lg:flex lg:items-center lg:gap-3">
            <LanguageToggle tone={isOverlay ? "light" : "dark"} compact />
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={`${t.nav.search} (Ctrl+K)`}
              className={cn(
                "inline-flex h-[36px] w-[36px] items-center justify-center rounded-[2px] border transition-colors cursor-pointer",
                isOverlay
                  ? "border-ivory/30 text-ivory/90 hover:border-ivory/70 hover:text-ivory"
                  : "border-rule-strong text-ink-muted hover:border-forest hover:text-forest"
              )}
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <Link
              href="/login"
              className={cn(
                "hidden xl:inline-flex items-center gap-1 px-1 text-[13px] font-medium tracking-[0.02em] transition-colors whitespace-nowrap",
                isOverlay
                  ? "text-ivory/88 hover:text-ivory"
                  : "text-ink-muted hover:text-forest"
              )}
            >
              <span>{t.nav.portals}</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
            </Link>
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

      {/* Mobile Full-Height Editorial Menu with Language Toggle */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
            className="fixed inset-0 top-[72px] z-30 overflow-y-auto bg-ivory lg:hidden no-print"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <Container className="flex min-h-full flex-col justify-between py-6">
              <div>
                <div className="mb-5 flex items-center justify-between border-b border-rule pb-4">
                  <span className="text-xs font-medium tracking-[0.1em] uppercase text-ink-subtle">
                    {lang === "bn" ? "ভাষা নির্বাচন করুন" : "Language"}
                  </span>
                  <LanguageToggle tone="dark" />
                </div>

                <div className="border-t border-rule">
                  {navGroups.map((group) => {
                    const expanded = mobileExpanded === group.id;
                    return (
                      <div key={group.id} className="border-b border-rule">
                        <button
                          type="button"
                          aria-expanded={expanded}
                          onClick={() =>
                            setMobileExpanded(expanded ? null : group.id)
                          }
                          className="flex min-h-[54px] w-full items-center justify-between py-3 text-left cursor-pointer"
                        >
                          <span className="font-display text-2xl text-forest">
                            {group.label}
                          </span>
                          <ChevronDown
                            aria-hidden="true"
                            className={cn(
                              "h-4 w-4 text-ink-muted transition-transform duration-200",
                              expanded && "rotate-180"
                            )}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {expanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                              className="overflow-hidden"
                            >
                              <div className="flex flex-col pb-4 pl-1">
                                {group.children.map((item) => (
                                  <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="py-2.5 text-[15px] text-ink-muted hover:text-forest"
                                  >
                                    {item.label}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 space-y-5 border-t border-rule pt-6">
                <div className="grid grid-cols-2 gap-3">
                  <ButtonLink
                    href="/admissions/apply"
                    variant="primary"
                    size="md"
                    onClick={() => setMobileOpen(false)}
                    className="w-full"
                  >
                    {t.nav.applyNow}
                  </ButtonLink>
                  <ButtonLink
                    href="/login"
                    variant="secondary"
                    size="md"
                    onClick={() => setMobileOpen(false)}
                    className="w-full"
                  >
                    {t.nav.portals}
                  </ButtonLink>
                </div>
                <p
                  lang={lang === "bn" ? "en" : "bn"}
                  className="font-bengali-serif text-sm text-ink-subtle"
                >
                  {t.brand.taglineEcho}
                </p>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>

      <QuickSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
