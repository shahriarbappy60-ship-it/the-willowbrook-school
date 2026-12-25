import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve("tests/artifacts/clean");
fs.mkdirSync(OUT_DIR, { recursive: true });
const BASE_URL = process.env.BASE_URL ?? "http://127.0.0.1:3000";

async function main() {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const consoleErrors = [];
  const pageErrors = [];

  try {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(m.text()); });
    page.on("pageerror", (e) => pageErrors.push(e.message));

    await page.goto(`${BASE_URL}/`, { waitUntil: "load" });
    await page.waitForTimeout(450);

    // 1. Strict English Purity Check (ignore only the বাংলা switcher button text)
    const leakedBengali = await page.evaluate(() => {
      const clone = document.body.cloneNode(true);
      clone.querySelectorAll('[aria-label="Language switcher"]').forEach((el) => el.remove());
      const matches = (clone.textContent || "").match(/[\u0980-\u09FF]+/g);
      return matches ?? [];
    });
    console.log("EN mode Bengali leaks on /:", leakedBengali.length, leakedBengali);

    const homeHeight = await page.evaluate(() => document.body.scrollHeight);
    console.log("Ultra-clean homepage height:", homeHeight, "px");

    await page.screenshot({ path: path.join(OUT_DIR, "clean-en-hero.png") });
    for (let y = 0; y <= homeHeight; y += 800) {
      await page.evaluate((pos) => window.scrollTo(0, pos), y);
      await page.waitForTimeout(90);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(OUT_DIR, "clean-en-full.png"), fullPage: true });

    const axeEn = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    console.log("EN mode axe violations:", axeEn.violations.length);

    // Check /about & /philosophy purity too
    const subLeaks = {};
    for (const r of ["/about", "/philosophy"]) {
      await page.goto(`${BASE_URL}${r}`, { waitUntil: "load" });
      await page.waitForTimeout(200);
      const found = await page.evaluate(() => {
        const clone = document.body.cloneNode(true);
        clone.querySelectorAll('[aria-label="Language switcher"]').forEach((el) => el.remove());
        return (clone.textContent || "").match(/[\u0980-\u09FF]+/g) ?? [];
      });
      subLeaks[r] = found.length;
    }
    console.log("Subpage EN Bengali leaks:", subLeaks);

    // 2. Switch to Bangla and capture hero + axe check
    await page.goto(`${BASE_URL}/`, { waitUntil: "load" });
    await page.waitForTimeout(300);
    await page.locator("header").getByRole("button", { name: "বাংলা" }).click();
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(OUT_DIR, "clean-bn-hero.png") });
    const axeBn = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    console.log("BN mode axe violations:", axeBn.violations.length);

    // Switch back to EN so browser state stays clean
    await page.locator("header").getByRole("button", { name: "EN", exact: true }).click();

    // Mobile check
    const mCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const mPage = await mCtx.newPage();
    await mPage.goto(`${BASE_URL}/`, { waitUntil: "load" });
    await mPage.waitForTimeout(300);
    const mobileOverflow = await mPage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    console.log("Mobile overflow:", mobileOverflow);

    console.log("Console errors:", consoleErrors.length, consoleErrors);
    console.log("Page errors:", pageErrors.length, pageErrors);

    if (
      leakedBengali.length ||
      Object.values(subLeaks).some((n) => n > 0) ||
      axeEn.violations.length ||
      axeBn.violations.length ||
      mobileOverflow ||
      consoleErrors.length ||
      pageErrors.length
    ) {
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
