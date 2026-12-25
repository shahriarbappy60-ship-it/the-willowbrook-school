import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve("tests/artifacts/ux-polish");
fs.mkdirSync(OUT_DIR, { recursive: true });
const BASE_URL = process.env.BASE_URL ?? "http://127.0.0.1:3000";

async function main() {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const consoleErrors = [];
  const pageErrors = [];

  try {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(`${page.url()} :: ${m.text()}`); });
    page.on("pageerror", (e) => pageErrors.push(e.message));

    // 1. Homepage: height, screenshots, axe, lightbox Prev/Next, testimonial arrows
    await page.goto(`${BASE_URL}/`, { waitUntil: "load" });
    await page.waitForTimeout(450);
    const homeHeight = await page.evaluate(() => document.body.scrollHeight);
    console.log("Streamlined homepage height:", homeHeight, "px");

    await page.screenshot({ path: path.join(OUT_DIR, "home-hero-desktop.png") });
    for (let y = 0; y <= homeHeight; y += 800) {
      await page.evaluate((pos) => window.scrollTo(0, pos), y);
      await page.waitForTimeout(100);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(OUT_DIR, "home-full-desktop.png"), fullPage: true });

    const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    console.log("Homepage axe violations:", axe.violations.length);
    for (const v of axe.violations) {
      console.log(`  [${v.impact}] ${v.id}: ${v.help} (${v.nodes.length} nodes)`);
      for (const n of v.nodes) {
        console.log(`    target=${JSON.stringify(n.target)} msg=${n.any?.[0]?.message ?? ""}`);
      }
    }

    // Quick Search (Ctrl+K)
    await page.getByRole("button", { name: /Search site/i }).click();
    await page.waitForTimeout(200);
    await page.fill("input[type='search']", "Grade 1");
    await page.waitForTimeout(150);
    const searchFound = await page.getByText(/Grade 1 \(Ages 6 – 7\)/i).isVisible();
    console.log("QuickSearch found Grade 1:", searchFound);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(200);

    // Lightbox Prev/Next + Counter
    await page.getByRole("button", { name: /Morning Arrival in the Courtyard/i }).click();
    await page.waitForTimeout(250);
    const plate1 = await page.getByText("Plate 1 of 3").isVisible();
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(200);
    const plate2 = await page.getByText("Plate 2 of 3").isVisible();
    console.log("Lightbox ArrowRight navigation:", plate1, "->", plate2);
    await page.keyboard.press("Escape");

    // 2. Article hero framing above the fold
    await page.goto(`${BASE_URL}/news/autumn-botanical-exhibition`, { waitUntil: "load" });
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(OUT_DIR, "article-above-fold.png") });

    // 3. Admission Wizard localStorage draft recovery + inline error + jump
    await page.goto(`${BASE_URL}/admissions/apply`, { waitUntil: "load" });
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(OUT_DIR, "wizard-desktop.png") });
    await page.getByRole("button", { name: "Continue" }).click(); // Step 2
    await page.getByRole("button", { name: "Continue" }).click(); // Step 3
    await page.getByRole("button", { name: "Continue" }).click(); // Trigger inline error
    const inlineErr = await page.getByText("Enter the child's full name.").isVisible();
    await page.fill("#st-name", "Maya Karim");
    await page.fill("#st-dob", "2020-05-10");
    await page.waitForTimeout(250);
    await page.reload({ waitUntil: "load" });
    await page.waitForTimeout(250);
    const restoredName = await page.inputValue("#st-name");
    console.log("Wizard inline error:", inlineErr, "| Draft restored after reload:", restoredName === "Maya Karim");
    // Clean up test draft
    await page.getByRole("button", { name: /Clear draft/i }).click();

    // 4. Admission Status Lookup
    await page.goto(`${BASE_URL}/admissions/status`, { waitUntil: "load" });
    await page.fill("#status-ref", "WBS-2027-4821");
    await page.fill("#status-email", "parent@willowbrook.edu.example");
    await page.getByRole("button", { name: /Check Status/i }).click();
    await page.waitForTimeout(200);
    const statusOk = await page.getByText("Under Review (Demo)").isVisible();
    console.log("Admission status lookup:", statusOk);

    // 5. Custom 404
    const res404 = await page.goto(`${BASE_URL}/nonexistent-courtyard-path`, { waitUntil: "load" });
    const has404Copy = await page.getByText(/This courtyard path does not exist/i).isVisible();
    console.log("Custom 404 status:", res404?.status(), "copy visible:", has404Copy);

    // 6. Mobile sweep
    const mCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const mPage = await mCtx.newPage();
    await mPage.goto(`${BASE_URL}/`, { waitUntil: "load" });
    await mPage.waitForTimeout(350);
    const mOverflow = await mPage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    console.log("Mobile overflow:", mOverflow);
    await mPage.screenshot({ path: path.join(OUT_DIR, "home-hero-mobile.png") });

    // Ignore intentional 404 console line from nonexistent-courtyard-path
    const realConsoleErrors = consoleErrors.filter((e) => !e.includes("nonexistent-courtyard-path"));
    console.log("Real console errors:", realConsoleErrors.length, realConsoleErrors);
    console.log("Page errors:", pageErrors.length, pageErrors);

    if (
      axe.violations.length ||
      !searchFound ||
      !plate1 ||
      !plate2 ||
      !inlineErr ||
      restoredName !== "Maya Karim" ||
      !statusOk ||
      !has404Copy ||
      mOverflow ||
      realConsoleErrors.length ||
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
