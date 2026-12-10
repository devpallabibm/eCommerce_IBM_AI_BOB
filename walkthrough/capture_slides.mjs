import { chromium } from 'playwright';

const BASE = 'http://localhost:3000';
const OUT = 'walkthrough/shots';

const browser = await chromium.launch({ channel: 'msedge' });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 810 }, deviceScaleFactor: 1.5 });
const page = await ctx.newPage();

const shot = async (name) => {
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${OUT}/${name}.png` });
  console.log('captured', name);
};
const step = async (name, fn) => {
  try { await fn(); } catch (e) { console.log('FAILED', name, e.message.split('\n')[0]); }
};

await page.goto(BASE, { waitUntil: 'networkidle' });
await shot('01_home_hero');

await step('home_categories', async () => {
  await page.evaluate(() => window.scrollTo(0, 850));
  await shot('02_home_categories');
});
await step('home_featured', async () => {
  await page.evaluate(() => window.scrollTo(0, 1700));
  await shot('03_home_featured');
});

await step('search', async () => {
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.fill('input[placeholder^="Search by title"]', 'sil');
  await shot('04_search');
  await page.fill('input[placeholder^="Search by title"]', '');
});

await page.goto(`${BASE}/books`, { waitUntil: 'networkidle' });
await shot('05_books');

await step('quickview', async () => {
  const card = page.locator('button[aria-label="Quick preview"], button:has-text("Quick View")').first();
  await page.locator('a[href^="/books/book-"]').first().hover();
  await card.click({ force: true });
  await shot('06_quickview');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
});

await page.goto(`${BASE}/books/book-1`, { waitUntil: 'networkidle' });
await shot('07_details');
await step('reviews', async () => {
  await page.evaluate(() => window.scrollTo(0, 1100));
  await shot('08_reviews');
  await page.evaluate(() => window.scrollTo(0, 0));
});

await step('add_to_bag', async () => {
  await page.click('button:has-text("Add to Shopping Bag")');
  await page.waitForTimeout(500);
  await shot('09_cart_drawer');
});

await page.goto(`${BASE}/books/book-2`, { waitUntil: 'networkidle' });
await step('add2', async () => {
  await page.click('button:has-text("Add to Shopping Bag")');
  await page.waitForTimeout(500);
});

await page.goto(`${BASE}/cart`, { waitUntil: 'networkidle' });
await step('promo', async () => {
  await page.fill('input[placeholder^="Promo code"]', 'WELCOME10');
  await page.keyboard.press('Enter');
  await page.click('button:has-text("Apply")').catch(() => {});
});
await shot('10_cart');

await page.goto(`${BASE}/checkout`, { waitUntil: 'networkidle' });
await step('checkout', async () => {
  await page.fill('input[placeholder="your.email@example.com"]', 'eleanor.sterling@example.com');
  await page.fill('input[placeholder="+1 (555) 000-0000"]', '+1 (555) 000-0000');
  await page.fill('input[placeholder="Jane"]', 'Eleanor');
  await page.fill('input[placeholder="Austen"]', 'Sterling');
  await page.fill('input[placeholder="123 Literary Way"]', '742 Evergreen Terrace');
  await page.fill('input[placeholder="New York"]', 'Portland');
  await page.fill('input[placeholder="NY"]', 'OR');
  await page.fill('input[placeholder="10001"]', '97201');
});
await shot('11_checkout');

await step('place_order', async () => {
  await page.fill('input[placeholder="4242 4242 4242 4242"]', '4242 4242 4242 4242');
  await page.fill('input[placeholder="Jane Austen"]', 'Eleanor Sterling');
  await page.fill('input[placeholder="MM/YY"]', '12/28');
  await page.fill('input[placeholder="123"]', '123');
  await page.click('button:has-text("Place Order")');
  await page.waitForTimeout(2200);
  await shot('12_order_success');
});

await page.goto(`${BASE}/login`, { waitUntil: 'networkidle' });
await step('login', async () => {
  await page.click('button:has-text("Auto-fill")');
  await shot('13_login');
  await page.click('button[type="submit"]:has-text("Sign In")');
  await page.waitForTimeout(2000);
});

await page.goto(`${BASE}/profile`, { waitUntil: 'networkidle' });
await shot('14_profile');

await page.goto(`${BASE}/wishlist`, { waitUntil: 'networkidle' });
await shot('15_wishlist');

await browser.close();
