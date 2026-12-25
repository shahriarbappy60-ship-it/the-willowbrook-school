import { chromium } from "playwright";
const b = await chromium.launch({ channel: "chrome", headless: true });
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
const failed = [];
p.on("response", (r) => { if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`); });
await p.goto("http://127.0.0.1:3000/", { waitUntil: "networkidle" });
await p.waitForTimeout(450);
const info = await p.evaluate(() => ({
  bg: getComputedStyle(document.body).backgroundColor,
  h1Font: getComputedStyle(document.querySelector("h1")).fontFamily,
  h1Size: getComputedStyle(document.querySelector("h1")).fontSize,
  stylesheets: document.styleSheets.length,
}));
await p.screenshot({ path: "tests/artifacts/audit-4-5/live-3000-restored.png" });
console.log(JSON.stringify({ failed, info }));
await b.close();
if (failed.length) process.exit(1);
