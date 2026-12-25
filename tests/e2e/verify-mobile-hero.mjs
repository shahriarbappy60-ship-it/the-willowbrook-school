import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve("tests/artifacts/mobile-hero");
fs.mkdirSync(OUT_DIR, { recursive: true });
const BASE_URL = "http://127.0.0.1:3000";

async function main() {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    // Mobile EN (390x844)
    const mCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const mPage = await mCtx.newPage();
    await mPage.goto(`${BASE_URL}/`, { waitUntil: "load" });
    await mPage.waitForTimeout(550);
    await mPage.screenshot({ path: path.join(OUT_DIR, "mobile-en.png") });
    const mOverflow = await mPage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    const axeEn = await new AxeBuilder({ page: mPage }).withTags(["wcag2a", "wcag2aa"]).analyze();

    // Mobile BN
    await mPage.getByRole("button", { name: "Open menu" }).click();
    await mPage.waitForTimeout(250);
    await mPage.getByRole("dialog").getByRole("button", { name: "বাংলা" }).click();
    await mPage.waitForTimeout(200);
    await mPage.getByRole("button", { name: "মেনু বন্ধ করুন" }).click();
    await mPage.waitForTimeout(450);
    await mPage.screenshot({ path: path.join(OUT_DIR, "mobile-bn.png") });
    const mBnOverflow = await mPage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    const axeBn = await new AxeBuilder({ page: mPage }).withTags(["wcag2a", "wcag2aa"]).analyze();

    // Desktop EN sanity check
    const dCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const dPage = await dCtx.newPage();
    await dPage.goto(`${BASE_URL}/`, { waitUntil: "load" });
    await dPage.waitForTimeout(550);
    await dPage.screenshot({ path: path.join(OUT_DIR, "desktop-en.png") });

    console.log("Mobile EN overflow:", mOverflow, "| axe:", axeEn.violations.length);
    console.log("Mobile BN overflow:", mBnOverflow, "| axe:", axeBn.violations.length);

    if (mOverflow || mBnOverflow || axeEn.violations.length || axeBn.violations.length) {
      process.exitCode = 1;
    }
  } finally {
    await browser.close();
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
