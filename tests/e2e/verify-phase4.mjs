import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve("tests/artifacts/phase4");
fs.mkdirSync(OUT_DIR, { recursive: true });
const BASE_URL = process.env.BASE_URL ?? "http://127.0.0.1:3100";

const ROUTES = [
  "/",
  "/about",
  "/philosophy",
  "/leadership",
  "/faculty",
  "/academics",
  "/academics/seedlings",
  "/academics/grade-5",
  "/admissions",
  "/admissions/apply",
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

async function main() {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const consoleErrors = [];
  const pageErrors = [];
  const badRoutes = [];

  try {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(`${page.url()} :: ${m.text()}`); });
    page.on("pageerror", (e) => pageErrors.push(`${page.url()} :: ${e.message}`));

    for (const route of ROUTES) {
      const res = await page.goto(`${BASE_URL}${route}`, { waitUntil: "load" });
      await page.waitForTimeout(150);
      const status = res?.status() ?? 0;
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      const broken = await page.evaluate(() =>
        [...document.querySelectorAll("img")]
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .length
      );
      if (status !== 200 || overflow || broken > 0) {
        badRoutes.push({ route, status, overflow, broken });
      }
      if (["/", "/about", "/academics/seedlings", "/admissions/apply", "/news/autumn-botanical-exhibition"].includes(route)) {
        const name = route === "/" ? "home" : route.replace(/\//g, "_").slice(1);
        await page.screenshot({ path: path.join(OUT_DIR, `${name}.png`) });
      }
    }

    console.log(`Crawled ${ROUTES.length} routes. Issues:`, badRoutes.length, badRoutes);

    // Homepage axe-core check (verify Soft Sage contrast fix!)
    await page.goto(`${BASE_URL}/`, { waitUntil: "load" });
    await page.waitForTimeout(400);
    const axeHome = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    console.log(`Homepage axe violations: ${axeHome.violations.length}`);
    for (const v of axeHome.violations) {
      console.log(`  - [${v.impact}] ${v.id}: ${v.help} (${v.nodes.length} nodes)`);
    }

    // Walkthrough 8-step Admission Wizard
    await page.goto(`${BASE_URL}/admissions/apply`, { waitUntil: "load" });
    await page.getByRole("button", { name: "Continue" }).click(); // -> Step 2
    await page.getByRole("button", { name: "Continue" }).click(); // -> Step 3
    await page.fill("#st-name", "Aarav Rahman");
    await page.fill("#st-dob", "2020-03-15");
    await page.getByRole("button", { name: "Continue" }).click(); // -> Step 4
    await page.fill("#gd-name", "Nadia Rahman");
    await page.fill("#gd-email", "nadia@willowbrook.edu.example");
    await page.fill("#gd-phone", "+880 1700 000111");
    await page.getByRole("button", { name: "Continue" }).click(); // -> Step 5
    await page.getByRole("button", { name: "Continue" }).click(); // -> Step 6
    await page.getByRole("button", { name: "Continue" }).click(); // -> Step 7 Review
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: "Submit Application" }).click();
    await page.waitForTimeout(700);
    const receiptVisible = await page.getByText(/Application Received/i).isVisible();
    console.log("Admission 8-step wizard receipt shown:", receiptVisible);

    // FAQ search check
    await page.goto(`${BASE_URL}/faq`, { waitUntil: "load" });
    await page.fill("input[placeholder='Search questions...']", "Bengali");
    await page.waitForTimeout(200);
    const faqFiltered = await page.getByText(/How does Willowbrook approach Bengali/i).isVisible();
    console.log("FAQ search filtered cleanly:", faqFiltered);

    // Mobile overflow sweep on key routes
    const mCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const mPage = await mCtx.newPage();
    const mobileIssues = [];
    for (const route of ["/", "/about", "/faculty", "/academics/grade-1", "/admissions/apply", "/events", "/contact"]) {
      await mPage.goto(`${BASE_URL}${route}`, { waitUntil: "load" });
      await mPage.waitForTimeout(150);
      const ov = await mPage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      if (ov) mobileIssues.push(route);
    }
    console.log("Mobile overflow issues:", mobileIssues.length, mobileIssues);

    console.log("Console errors:", consoleErrors.length, consoleErrors.slice(0, 10));
    console.log("Page errors:", pageErrors.length, pageErrors);

    if (badRoutes.length || mobileIssues.length || consoleErrors.length || pageErrors.length || axeHome.violations.length || !receiptVisible || !faqFiltered) {
      process.exitCode = 1;
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
