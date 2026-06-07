const { chromium } = require("playwright");
const path = require("path");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1280, height: 800 });

  const out = path.join(__dirname);

  // 1. Home page — all events
  await page.goto("http://localhost:3000");
  await page.waitForLoadState("networkidle");
  await page.screenshot({ path: `${out}/01-home.png` });
  console.log("✅ 01-home.png");

  // 2. Search filtered to "jazz"
  await page.fill("#event-search", "jazz");
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${out}/02-search-jazz.png` });
  console.log("✅ 02-search-jazz.png");

  // 3. Detail page — Boston Calling (unique URL)
  await page.goto("http://localhost:3000/events/boston-calling-2025");
  await page.waitForLoadState("networkidle");
  await page.screenshot({ path: `${out}/03-detail-url.png` });
  console.log("✅ 03-detail-url.png");

  // 4. Scroll to lineup section
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(200);
  await page.screenshot({ path: `${out}/04-lineup.png` });
  console.log("✅ 04-lineup.png");

  // 5. 404 page
  await page.goto("http://localhost:3000/events/does-not-exist");
  await page.waitForLoadState("networkidle");
  await page.screenshot({ path: `${out}/05-404.png` });
  console.log("✅ 05-404.png");

  await browser.close();
  console.log("Done.");
})();
