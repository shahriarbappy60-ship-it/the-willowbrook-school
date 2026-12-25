import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve("tests/artifacts/phase3");
fs.mkdirSync(OUT_DIR, { recursive: true });
const BASE_URL = process.env.BASE_URL ?? "http://127.0.0.1:3100";

async function main() {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const consoleErrors = [];
  const pageErrors = [];

  try {
    // 1. Desktop 1440x900
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(m.text()); });
    page.on("pageerror", (e) => pageErrors.push(e.message));

    await page.goto(`${BASE_URL}/`, { waitUntil: "load" });
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(OUT_DIR, "home-hero-desktop.png") });

    // Trigger all scroll reveals
    const maxScroll = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y <= maxScroll; y += 750) {
      await page.evaluate((pos) => window.scrollTo(0, pos), y);
      await page.waitForTimeout(160);
    }
    await page.waitForTimeout(300);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);

    // Check all images loaded
    const brokenImages = await page.evaluate(() =>
      [...document.querySelectorAll("img")]
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute("src"))
    );
    console.log("Broken images:", brokenImages.length, brokenImages);

    const desktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    console.log("Desktop overflow:", desktopOverflow);

    await page.screenshot({ path: path.join(OUT_DIR, "home-full-desktop.png"), fullPage: true });

    // Interactive checks: Academic stage tab switch
    await page.getByRole("tab", { name: /Upper Primary/i }).click();
    await page.waitForTimeout(250);
    const grade5Visible = await page.getByRole("heading", { name: "Grade 5" }).isVisible();
    console.log("Stage tab switched to Upper Primary (Grade 5 visible):", grade5Visible);

    // Testimonial selector
    await page.getByRole("tab", { name: /Tariq Hossain/i }).click();
    await page.waitForTimeout(200);
    const quoteSwitched = await page.getByText(/Dr\. Tariq Hossain/).isVisible();
    console.log("Testimonial switched:", quoteSwitched);

    // Gallery lightbox
    await page.getByRole("button", { name: /Morning Arrival in the Courtyard/i }).click();
    await page.waitForTimeout(300);
    const lightboxOpen = await page.getByRole("dialog").isVisible();
    console.log("Gallery lightbox opened:", lightboxOpen);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(250);

    // Desktop dropdown hover/click check
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(200);
    await page.getByRole("button", { name: "About" }).click();
    await page.waitForTimeout(200);
    const dropdownVisible = await page.getByRole("link", { name: /Our Philosophy/i }).first().isVisible();
    console.log("Desktop nav dropdown opened:", dropdownVisible);
    await page.keyboard.press("Escape");

    // Accessibility check
    const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    console.log("Axe violations:", axe.violations.length);
    for (const v of axe.violations) {
      console.log(`  - [${v.impact}] ${v.id}: ${v.help} (${v.nodes.length} nodes)`);
      for (const n of v.nodes.slice(0, 4)) {
        console.log(`      target=${JSON.stringify(n.target)} msg=${n.any?.[0]?.message ?? ""}`);
      }
    }

    // 2. Tablet 768x1024
    const tCtx = await browser.newContext({ viewport: { width: 768, height: 1024 } });
    const tPage = await tCtx.newPage();
    await tPage.goto(`${BASE_URL}/`, { waitUntil: "load" });
    await tPage.waitForTimeout(350);
    const tabletOverflow = await tPage.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    console.log("Tablet overflow:", tabletOverflow);
    await tPage.screenshot({ path: path.join(OUT_DIR, "home-tablet.png") });

    // 3. Mobile 390x844
    const mCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const mPage = await mCtx.newPage();
    mPage.on("console", (m) => { if (m.type() === "error") consoleErrors.push(`[mobile] ${m.text()}`); });
    await mPage.goto(`${BASE_URL}/`, { waitUntil: "load" });
    await mPage.waitForTimeout(350);
    const mobileOverflow = await mPage.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    console.log("Mobile overflow:", mobileOverflow);
    await mPage.screenshot({ path: path.join(OUT_DIR, "home-hero-mobile.png") });

    await mPage.getByRole("button", { name: "Open menu" }).click();
    await mPage.waitForTimeout(350);
    await mPage.screenshot({ path: path.join(OUT_DIR, "home-menu-mobile.png") });
    await mPage.keyboard.press("Escape");

    console.log("Console errors:", consoleErrors.length, consoleErrors);
    console.log("Page errors:", pageErrors.length, pageErrors);

    if (consoleErrors.length || pageErrors.length || brokenImages.length || desktopOverflow || tabletOverflow || mobileOverflow) {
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
