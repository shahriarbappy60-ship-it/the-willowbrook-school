import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve("tests/artifacts/audit-4-5");
fs.mkdirSync(OUT_DIR, { recursive: true });
const BASE = "http://127.0.0.1:3101";

const ROUTES = [
  "/",
  "/about",
  "/philosophy",
  "/leadership",
  "/faculty",
  "/academics",
  "/academics/seedlings",
  "/academics/sprouts",
  "/academics/grade-1",
  "/academics/grade-2",
  "/academics/grade-3",
  "/academics/grade-4",
  "/academics/grade-5",
  "/admissions",
  "/admissions/apply",
  "/admissions/status",
  "/campus-life",
  "/facilities",
  "/activities",
  "/news",
  "/news/autumn-botanical-exhibition",
  "/events",
  "/gallery",
  "/contact",
  "/faq",
  "/privacy",
  "/terms",
  "/login",
];

const NAV_EXPECT = {
  "/about": "About",
  "/philosophy": "About",
  "/leadership": "About",
  "/faculty": "About",
  "/academics": "Academics",
  "/academics/seedlings": "Academics",
  "/academics/grade-5": "Academics",
  "/admissions": "Admissions",
  "/admissions/apply": "Admissions",
  "/admissions/status": "Admissions",
  "/campus-life": "Campus",
  "/facilities": "Campus",
  "/activities": "Campus",
  "/gallery": "Campus",
  "/events": "Campus",
  "/news": "News",
  "/news/autumn-botanical-exhibition": "News",
  "/contact": "Contact",
};

const SHOT_ROUTES = {
  "/": "home-desktop-en.png",
  "/about": "about-desktop-en.png",
  "/philosophy": "philosophy-sage-desktop.png",
  "/faculty": "faculty-desktop-en.png",
  "/leadership": "leadership-desktop-en.png",
  "/facilities": "facilities-desktop-en.png",
  "/gallery": "gallery-desktop-en.png",
  "/faq": "faq-desktop-en.png",
  "/admissions": "admissions-sage-desktop.png",
  "/admissions/apply": "apply-desktop-en.png",
  "/login": "login-desktop-en.png",
};

async function main() {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const results = {
    routes: [],
    navChecks: [],
    axeIssues: [],
    enLeaks: [],
    bnChecks: [],
    mobileIssues: [],
    consoleErrors: [],
    pageErrors: [],
    copyHits: [],
    dupImages: [],
  };

  try {
    // 1. Desktop EN audit across all 28 routes
    const dCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await dCtx.newPage();
    page.on("console", (m) => { if (m.type() === "error") results.consoleErrors.push(`${page.url()} :: ${m.text()}`); });
    page.on("pageerror", (e) => results.pageErrors.push(`${page.url()} :: ${e.message}`));

    for (const r of ROUTES) {
      const res = await page.goto(`${BASE}${r}`, { waitUntil: "load" });
      await page.waitForTimeout(250);
      const status = res?.status() ?? 0;

      // Scroll slightly to trigger images / reveals
      if (SHOT_ROUTES[r] || r === "/facilities" || r === "/gallery" || r === "/faculty") {
        const maxY = await page.evaluate(() => document.body.scrollHeight);
        for (let y = 0; y <= maxY; y += 900) {
          await page.evaluate((p) => window.scrollTo(0, p), y);
          await page.waitForTimeout(60);
        }
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(200);
      }

      const audit = await page.evaluate(() => {
        const overflow = document.documentElement.scrollWidth > window.innerWidth;
        const imgs = [...document.querySelectorAll("img")];
        const broken = imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute("src"));
        const srcs = imgs.map((i) => i.getAttribute("src") || "").filter(Boolean);
        const dup = srcs.filter((s, idx) => srcs.indexOf(s) !== idx);

        // Bengali leak check (exclude Language switcher)
        const clone = document.body.cloneNode(true);
        clone.querySelectorAll('[aria-label="Language switcher"]').forEach((el) => el.remove());
        const bnLeaks = (clone.textContent || "").match(/[\u0980-\u09FF]+/g) ?? [];

        // Check visible copy for "fictional" / "generated" (exclude footer disclaimer)
        const cloneNoFooter = clone.cloneNode(true);
        cloneNoFooter.querySelectorAll("footer").forEach((el) => el.remove());
        const bodyTxt = (cloneNoFooter.textContent || "");
        const copyMatches = [];
        for (const kw of ["fictional", "generated", "Phase 5", "Phase 8", "placeholder"]) {
          const re = new RegExp(`.{0,30}${kw}.{0,30}`, "gi");
          const found = bodyTxt.match(re);
          if (found) copyMatches.push({ kw, sample: found[0].trim() });
        }

        const activeNav = [...document.querySelectorAll('header nav[aria-label="Primary navigation"] a[aria-current="page"]')].map((a) => a.textContent?.trim());

        return { overflow, imgCount: imgs.length, broken, dup: [...new Set(dup)], bnLeaksCount: bnLeaks.length, bnSample: bnLeaks.slice(0, 3), copyMatches, activeNav, h: document.body.scrollHeight };
      });

      results.routes.push({ r, status, overflow: audit.overflow, imgCount: audit.imgCount, broken: audit.broken.length, h: audit.h });
      if (audit.dup.length) results.dupImages.push({ r, dup: audit.dup });
      if (audit.bnLeaksCount > 0) results.enLeaks.push({ r, count: audit.bnLeaksCount, sample: audit.bnSample });
      if (audit.copyMatches.length) results.copyHits.push({ r, matches: audit.copyMatches });

      if (NAV_EXPECT[r]) {
        const expected = NAV_EXPECT[r];
        const ok = audit.activeNav.length === 1 && audit.activeNav[0] === expected;
        if (!ok) results.navChecks.push({ r, expected, actual: audit.activeNav });
      }

      // Axe check on key representative routes
      if (["/", "/about", "/philosophy", "/leadership", "/faculty", "/academics", "/academics/seedlings", "/admissions", "/admissions/apply", "/admissions/status", "/campus-life", "/facilities", "/activities", "/news", "/news/autumn-botanical-exhibition", "/events", "/gallery", "/contact", "/faq", "/privacy", "/terms", "/login"].includes(r)) {
        const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
        if (axe.violations.length) {
          results.axeIssues.push({
            r,
            violations: axe.violations.map((v) => ({
              id: v.id,
              impact: v.impact,
              nodes: v.nodes.length,
              firstTarget: v.nodes[0]?.target,
              msg: v.nodes[0]?.any?.[0]?.message ?? v.help,
            })),
          });
        }
      }

      if (SHOT_ROUTES[r]) {
        await page.screenshot({ path: path.join(OUT_DIR, SHOT_ROUTES[r]) });
      }
    }

    // Also test FAQ & Gallery extra layout checks
    await page.goto(`${BASE}/faq`, { waitUntil: "load" });
    await page.waitForTimeout(200);
    const faqTabInfo = await page.evaluate(() => {
      const tablist = document.querySelector('[role="tablist"]');
      if (!tablist) return null;
      const r = tablist.getBoundingClientRect();
      const tabs = [...tablist.querySelectorAll('[role="tab"]')];
      const wrapped = tabs.some((t) => t.getBoundingClientRect().height > 44);
      const clipped = tablist.scrollWidth > tablist.clientWidth + 1;
      return { tabCount: tabs.length, listWidth: Math.round(r.width), scrollWidth: tablist.scrollWidth, wrapped, clipped };
    });

    await page.goto(`${BASE}/gallery`, { waitUntil: "load" });
    await page.waitForTimeout(200);
    const galleryInfo = await page.evaluate(() => {
      const imgs = [...document.querySelectorAll("main button .relative")];
      const heights = imgs.map((el) => Math.round(el.getBoundingClientRect().height));
      return { count: imgs.length, minH: Math.min(...heights), maxH: Math.max(...heights), allSameHeight: new Set(heights).size === 1 };
    });

    // 2. Bengali mode audit across all key public routes
    await page.goto(`${BASE}/`, { waitUntil: "load" });
    await page.waitForTimeout(300);
    await page.locator("header").getByRole("button", { name: "বাংলা" }).click();
    await page.waitForTimeout(300);

    const bnRoutes = ["/", "/about", "/philosophy", "/leadership", "/faculty", "/academics", "/academics/seedlings", "/admissions", "/admissions/apply", "/admissions/status", "/campus-life", "/facilities", "/activities", "/news", "/news/autumn-botanical-exhibition", "/events", "/gallery", "/contact", "/faq", "/privacy", "/terms", "/login"];
    for (const r of bnRoutes) {
      await page.goto(`${BASE}${r}`, { waitUntil: "load" });
      await page.waitForTimeout(220);
      const info = await page.evaluate(() => {
        const clone = document.body.cloneNode(true);
        clone.querySelectorAll('[aria-label="Language switcher"], footer').forEach((el) => el.remove());
        const mainText = (clone.querySelector("main")?.textContent || "").trim();
        const bnChars = (mainText.match(/[\u0980-\u09FF]/g) ?? []).length;
        const enWords = (mainText.match(/\b[A-Za-z]{4,}\b/g) ?? []).filter(
          (w) => !["Willowbrook", "Dhaka", "Bangladesh", "Banyan", "Walk", "Seedlings", "Sprouts", "Grade", "Zoom", "Email", "PDF", "JPG", "PNG"].includes(w)
        );
        const overflow = document.documentElement.scrollWidth > window.innerWidth;
        const h1 = document.querySelector("h1")?.textContent?.trim() ?? "";
        return { bnChars, enWordCount: enWords.length, enSample: [...new Set(enWords)].slice(0, 8), overflow, h1: h1.slice(0, 60) };
      });
      results.bnChecks.push({ r, ...info });
      if (["/", "/faculty", "/admissions/apply", "/login"].includes(r)) {
        const name = r === "/" ? "home-desktop-bn.png" : `${r.slice(1).replace(/\//g, "-")}-desktop-bn.png`;
        await page.screenshot({ path: path.join(OUT_DIR, name) });
      }
    }

    // Switch back to EN
    await page.locator("header").getByRole("button", { name: "EN", exact: true }).click();

    // 3. Mobile 390x844 audit across ALL 28 routes
    const mCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const mPage = await mCtx.newPage();
    mPage.on("console", (m) => { if (m.type() === "error") results.consoleErrors.push(`[mobile] ${mPage.url()} :: ${m.text()}`); });
    for (const r of ROUTES) {
      await mPage.goto(`${BASE}${r}`, { waitUntil: "load" });
      await mPage.waitForTimeout(180);
      const ov = await mPage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      if (ov) results.mobileIssues.push(r);
      if (["/", "/faculty", "/faq", "/gallery", "/login"].includes(r)) {
        const name = r === "/" ? "home-mobile-en.png" : `${r.slice(1).replace(/\//g, "-")}-mobile-en.png`;
        await mPage.screenshot({ path: path.join(OUT_DIR, name) });
      }
    }

    // Mobile BN hero screenshot
    await mPage.goto(`${BASE}/`, { waitUntil: "load" });
    await mPage.waitForTimeout(250);
    await mPage.getByRole("button", { name: "Open menu" }).click();
    await mPage.waitForTimeout(200);
    await mPage.getByRole("dialog").getByRole("button", { name: "বাংলা" }).click();
    await mPage.waitForTimeout(200);
    await mPage.getByRole("button", { name: "মেনু বন্ধ করুন" }).click();
    await mPage.waitForTimeout(450);
    await mPage.screenshot({ path: path.join(OUT_DIR, "home-mobile-bn.png") });
    const mBnOv = await mPage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);

    console.log(JSON.stringify({
      routeCount: results.routes.length,
      badRoutes: results.routes.filter((x) => x.status !== 200 || x.overflow || x.broken > 0),
      navFailures: results.navChecks,
      axeIssues: results.axeIssues,
      enLeaks: results.enLeaks,
      copyHits: results.copyHits,
      dupImages: results.dupImages,
      faqTabInfo,
      galleryInfo,
      bnHighEnglishRoutes: results.bnChecks.filter((b) => b.enWordCount > 5 || b.overflow || b.bnChars === 0),
      bnAllSummary: results.bnChecks.map((b) => ({ r: b.r, bnChars: b.bnChars, enWords: b.enWordCount, sample: b.enSample })),
      mobileOverflowRoutes: results.mobileIssues,
      mobileBnOverflow: mBnOv,
      consoleErrors: results.consoleErrors,
      pageErrors: results.pageErrors,
    }, null, 2));
  } finally {
    await browser.close();
  }
}

main().catch((err) => { console.error(err); process.exit(1); });
