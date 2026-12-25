import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve("tests/artifacts/i18n");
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

    // Click বাংলা button in header
    await page.locator("header").getByRole("button", { name: "বাংলা" }).click();
    await page.waitForTimeout(400);

    const htmlLang = await page.getAttribute("html", "lang");
    const bnHeroVisible = await page.getByText("স্বতন্ত্র প্রাথমিক বিদ্যালয়").isVisible();
    const bnOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    console.log("Bangla active html[lang]:", htmlLang, "| Hero BN visible:", bnHeroVisible, "| Desktop overflow:", bnOverflow);

    await page.screenshot({ path: path.join(OUT_DIR, "home-bangla-hero-desktop.png") });

    // Scroll to trigger reveals and take full-page Bangla screenshot
    const maxScroll = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y <= maxScroll; y += 850) {
      await page.evaluate((pos) => window.scrollTo(0, pos), y);
      await page.waitForTimeout(90);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(OUT_DIR, "home-bangla-full-desktop.png"), fullPage: true });

    // Accessibility audit in Bangla mode
    const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    console.log("Bangla mode axe violations:", axe.violations.length);

    // Reload and verify localStorage persistence
    await page.reload({ waitUntil: "load" });
    await page.waitForTimeout(350);
    const persistedLang = await page.getAttribute("html", "lang");
    console.log("Persisted lang after reload:", persistedLang);

    // Switch back to EN
    await page.locator("header").getByRole("button", { name: "EN", exact: true }).click();
    await page.waitForTimeout(250);
    const backToEn = await page.getAttribute("html", "lang");
    console.log("Switched back to EN html[lang]:", backToEn);

    // Mobile check with Bangla toggled inside mobile menu
    const mCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const mPage = await mCtx.newPage();
    await mPage.goto(`${BASE_URL}/`, { waitUntil: "load" });
    await mPage.waitForTimeout(300);
    await mPage.getByRole("button", { name: "Open menu" }).click();
    await mPage.waitForTimeout(250);
    await mPage.getByRole("dialog").getByRole("button", { name: "বাংলা" }).click();
    await mPage.waitForTimeout(250);
    await mPage.screenshot({ path: path.join(OUT_DIR, "mobile-menu-bangla.png") });
    const mobileOverflow = await mPage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    console.log("Mobile overflow in Bangla menu:", mobileOverflow);

    console.log("Console errors:", consoleErrors.length, consoleErrors);
    console.log("Page errors:", pageErrors.length, pageErrors);

    if (
      htmlLang !== "bn" ||
      !bnHeroVisible ||
      bnOverflow ||
      axe.violations.length ||
      persistedLang !== "bn" ||
      backToEn !== "en" ||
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
