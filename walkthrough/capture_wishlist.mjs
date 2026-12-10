import { chromium } from 'playwright';

const BASE = 'http://localhost:3000';
const browser = await chromium.launch({ channel: 'msedge' });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 810 }, deviceScaleFactor: 1.5 });
const page = await ctx.newPage();

await page.goto(`${BASE}/books`, { waitUntil: 'networkidle' });
const hearts = page.locator('button[aria-label="Save to wishlist"]');
for (let i = 0; i < 3; i++) {
  await hearts.first().click({ force: true });
  await page.waitForTimeout(400);
}
await page.goto(`${BASE}/wishlist`, { waitUntil: 'networkidle' });
await page.waitForTimeout(900);
await page.screenshot({ path: 'walkthrough/shots/15_wishlist.png' });

await page.goto(`${BASE}/books`, { waitUntil: 'networkidle' });
await page.waitForTimeout(900);
await page.screenshot({ path: 'walkthrough/shots/05_books.png' });
await browser.close();
