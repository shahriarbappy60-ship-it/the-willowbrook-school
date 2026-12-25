"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, Search, X, ArrowUpRight } from "lucide-react";
import { WillowbrookWordmark } from "@/components/brand/WillowbrookMarks";
import { ButtonLink, Container } from "@/components/ui";
import { QuickSearch } from "@/components/editorial/QuickSearch";
import { SCHOOL } from "@/data/school";
import { cn } from "@/lib/cn";
import { EASE_EDITORIAL } from "@/lib/motion";

interface NavGroup {
  label: string;
  href: string;
  children?: { label: string; href: string; desc: string }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About the School", href: "/about", desc: "Our story, mission & heritage" },
      { label: "Our Philosophy", href: "/philosophy", desc: "Inquiry-led bilingual pedagogy" },
      { label: "Leadership", href: "/leadership", desc: "Principal's message & governance" },
      { label: "Faculty & Teachers", href: "/faculty", desc: "Meet our educators & ateliers" },
    ],
  },
  {
    label: "Academics",
    href: "/academics",
    children: [
      { label: "Academic Overview", href: "/academics", desc: "Early Years through Grade 5" },
      { label: "Seedlings & Sprouts", href: "/academics/seedlings", desc: "Early Years foundations (Ages 3–5)" },
      { label: "Grade 1 – Grade 3", href: "/academics/grade-1", desc: "Lower Primary curiosity & literacy" },
      { label: "Grade 4 – Grade 5", href: "/academics/grade-5", desc: "Upper Primary seminars & capstone" },
    ],
  },
  {
    label: "Campus",
    href: "/campus-life",
    children: [
      { label: "Campus Life", href: "/campus-life", desc: "Daily rhythm, care & community" },
      { label: "Facilities", href: "/facilities", desc: "Courtyard, library, studios & gardens" },
      { label: "Student Activities", href: "/activities", desc: "Choir, ceramics, sketching & clubs" },
      { label: "Gallery", href: "/gallery", desc: "Editorial photographs of campus" },
    ],
  },
  {
    label: "Admissions",
    href: "/admissions",
    children: [
      { label: "Admissions Overview", href: "/admissions", desc: "Process, sessions & requirements" },
      { label: "Apply Online", href: "/admissions/apply", desc: "8-step application wizard" },
      { label: "Application Status", href: "/admissions/status", desc: "Lookup by reference code" },
      { label: "FAQ", href: "/faq", desc: "Common family questions" },
      { label: "Contact & Visit", href: "/contact", desc: "Arrange a morning walk" },
    ],
  },
  {
    label: "Journal",
    href: "/news",
    children: [
      { label: "News & Announcements", href: "/news", desc: "Notes from classrooms & studios" },
      { label: "Events Calendar", href: "/events", desc: "Open mornings, recitals & dates" },
    ],
  },
];

export function SiteHeader({ overlayHero = false }: { overlayHero?: boolean }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>("About");
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const isOverlay = overlayHero && !scrolled && !mobileOpen && !openMenu;

  const scheduleClose = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setOpenMenu(null), 150);
  };

  const openGroup = (label: string) => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setOpenMenu(label);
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
        <Container className="flex h-[72px] items-center justify-between gap-4 lg:h-[76px]">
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

          {/* Desktop Navigation: Direct 1-click links + smooth flyout */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex lg:items-center lg:gap-7 xl:gap-8"
          >
            {NAV_GROUPS.map((group) => {
              const isOpen = openMenu === group.label;
              const isActive =
                pathname === group.href ||
                group.children?.some((c) => pathname.startsWith(c.href));

              return (
                <div
                  key={group.label}
                  className="relative"
                  onMouseEnter={() => openGroup(group.label)}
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
                      onClick={() => setOpenMenu(isOpen ? null : group.label)}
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
                    {isOpen && group.children && (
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

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex lg:items-center lg:gap-4">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search site (Ctrl+K)"
              className={cn(
                "inline-flex h-9 items-center gap-2 rounded-[2px] border px-3 text-[12.5px] transition-colors cursor-pointer",
                isOverlay
                  ? "border-ivory/30 text-ivory/90 hover:border-ivory/70 hover:text-ivory"
                  : "border-rule text-ink-muted hover:border-forest hover:text-forest"
              )}
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden xl:inline">Search</span>
            </button>
            <Link
              href="/login"
              className={cn(
                "inline-flex items-center gap-1 text-[13px] font-medium tracking-[0.02em] transition-colors whitespace-nowrap",
                isOverlay
                  ? "text-ivory/88 hover:text-ivory"
                  : "text-ink-muted hover:text-forest"
              )}
            >
              <span>Portals</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
            </Link>
            <ButtonLink
              href="/admissions/apply"
              variant={isOverlay ? "outlineDark" : "primary"}
              size="sm"
            >
              Apply
            </ButtonLink>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search site"
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-[2px] border transition-colors cursor-pointer",
                isOverlay
                  ? "border-ivory/35 text-ivory"
                  : "border-rule-strong text-forest"
              )}
            >
              <Search className="h-4 w-4" />
            </button>
            <Link
              href="/admissions/apply"
              className={cn(
                "inline-flex h-10 items-center border px-3.5 text-[13px] font-medium rounded-[2px] whitespace-nowrap",
                isOverlay
                  ? "border-ivory/55 text-ivory"
                  : "border-forest bg-forest text-ivory"
              )}
            >
              Apply
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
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

      {/* Mobile Full-Height Editorial Menu */}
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
              <div className="border-t border-rule">
                {NAV_GROUPS.map((group) => {
                  const expanded = mobileExpanded === group.label;
                  return (
                    <div key={group.label} className="border-b border-rule">
                      <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() =>
                          setMobileExpanded(expanded ? null : group.label)
                        }
                        className="flex min-h-[56px] w-full items-center justify-between py-3 text-left cursor-pointer"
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
                        {expanded && group.children && (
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

              <div className="mt-8 space-y-5 border-t border-rule pt-6">
                <div className="grid grid-cols-2 gap-3">
                  <ButtonLink
                    href="/admissions/apply"
                    variant="primary"
                    size="md"
                    onClick={() => setMobileOpen(false)}
                    className="w-full"
                  >
                    Apply Now
                  </ButtonLink>
                  <ButtonLink
                    href="/login"
                    variant="secondary"
                    size="md"
                    onClick={() => setMobileOpen(false)}
                    className="w-full"
                  >
                    Portals
                  </ButtonLink>
                </div>
                <p
                  lang="bn"
                  className="font-bengali-serif text-sm text-ink-subtle"
                >
                  {SCHOOL.bengaliTagline}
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
