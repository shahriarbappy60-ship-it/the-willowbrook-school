import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve("tests/artifacts/phase2");
fs.mkdirSync(OUT_DIR, { recursive: true });

const BASE_URL = process.env.BASE_URL ?? "http://127.0.0.1:3100";

async function main() {
  const browser = await chromium.launch({
    channel: "chrome",
    headless: true,
  });

  const consoleErrors = [];
  const pageErrors = [];

  try {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    const page = await context.newPage();

    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));

    // 1. Check home cover
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(OUT_DIR, "home-cover-desktop.png") });

    // 2. Check /design-system desktop
    await page.goto(`${BASE_URL}/design-system`, { waitUntil: "networkidle" });
    await page.waitForTimeout(600);

    // Check web fonts loaded
    const loadedFonts = await page.evaluate(async () => {
      await document.fonts.ready;
      return [...new Set([...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family))];
    });
    console.log("Loaded fonts:", loadedFonts);

    // Scroll through page so whileInView reveals trigger
    const maxScroll = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y <= maxScroll; y += 700) {
      await page.evaluate((pos) => window.scrollTo(0, pos), y);
      await page.waitForTimeout(200);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);

    await page.screenshot({
      path: path.join(OUT_DIR, "design-system-desktop.png"),
      fullPage: true,
    });

    // Check horizontal overflow desktop
    const desktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    console.log("Desktop horizontal overflow:", desktopOverflow);

    // Test interactive controls: Tabs, Accordion, Form validation, Dialog
    await page.getByRole("tab", { name: /Early Years/i }).click();
    const tabSelected = await page.getByRole("tab", { name: /Early Years/i }).getAttribute("aria-selected");
    console.log("Tab Early Years selected:", tabSelected);

    await page.getByRole("button", { name: /Why pair Newsreader/i }).click();
    await page.waitForTimeout(300);
    const accExpanded = await page.getByRole("button", { name: /Why pair Newsreader/i }).getAttribute("aria-expanded");
    console.log("Accordion expanded:", accExpanded);

    await page.getByRole("button", { name: /Test Validation/i }).click();
    await page.waitForTimeout(250);
    const hasValidationError = await page.getByText(/Please enter a valid email address/i).isVisible();
    console.log("Form validation error shown:", hasValidationError);

    await page.getByRole("button", { name: /Open Dialog/i }).click();
    await page.waitForTimeout(300);
    const dialogVisible = await page.getByRole("dialog").isVisible();
    console.log("Dialog opened:", dialogVisible);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(300);
    const dialogClosed = !(await page.getByRole("dialog").isVisible());
    console.log("Dialog closed via Escape:", dialogClosed);

    // Accessibility check (axe-core WCAG 2 A/AA)
    const axe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();
    console.log(`Axe violations: ${axe.violations.length}`);
    for (const v of axe.violations) {
      console.log(`  - [${v.impact}] ${v.id}: ${v.help} (${v.nodes.length} nodes)`);
      for (const n of v.nodes) {
        console.log(`      target=${JSON.stringify(n.target)} html=${n.html.slice(0, 120)} msg=${n.any?.[0]?.message ?? ""}`);
      }
    }

    // 3. Mobile 390x844
    const mobileContext = await browser.newContext({
      viewport: { width: 390, height: 844 },
    });
    const mPage = await mobileContext.newPage();
    mPage.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(`[mobile] ${msg.text()}`);
    });
    mPage.on("pageerror", (err) => pageErrors.push(`[mobile] ${err.message}`));

    await mPage.goto(`${BASE_URL}/design-system`, { waitUntil: "networkidle" });
    await mPage.waitForTimeout(400);
    const mobileOverflow = await mPage.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    console.log("Mobile horizontal overflow:", mobileOverflow);
    await mPage.screenshot({
      path: path.join(OUT_DIR, "design-system-mobile.png"),
    });

    console.log("Console errors:", consoleErrors.length, consoleErrors);
    console.log("Page errors:", pageErrors.length, pageErrors);

    if (consoleErrors.length || pageErrors.length || desktopOverflow || mobileOverflow) {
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
