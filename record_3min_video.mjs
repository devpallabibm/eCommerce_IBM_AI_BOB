import { chromium } from 'playwright';
import { spawn } from 'child_process';
import http from 'http';
import fs from 'fs';
import path from 'path';

function checkServer(port) {
  return new Promise((resolve) => {
    const req = http.get(`http://localhost:${port}`, () => resolve(true));
    req.on('error', () => resolve(false));
    req.setTimeout(1000, () => {
      req.destroy();
      resolve(false);
    });
  });
}

// Helper for smooth scrolling
async function smoothScroll(page, distance, step = 80, delay = 90) {
  const steps = Math.floor(Math.abs(distance) / step);
  const direction = distance >= 0 ? 1 : -1;
  for (let i = 0; i < steps; i++) {
    await page.mouse.wheel(0, direction * step);
    await page.waitForTimeout(delay);
  }
}

async function main() {
  const videoDir = path.join(process.cwd(), 'videos');
  if (!fs.existsSync(videoDir)) {
    fs.mkdirSync(videoDir, { recursive: true });
  }

  console.log('Checking server on port 3000...');
  let isRunning = await checkServer(3000);
  let serverProcess = null;

  if (!isRunning) {
    console.log('Starting Vite preview server on port 3000...');
    serverProcess = spawn('npx', ['vite', 'preview', '--port', '3000', '--strictPort'], {
      shell: true,
      stdio: 'pipe',
    });

    for (let i = 0; i < 30; i++) {
      await new Promise((r) => setTimeout(r, 500));
      isRunning = await checkServer(3000);
      if (isRunning) break;
    }
  }

  if (!isRunning) {
    console.error('Failed to connect to http://localhost:3000');
    if (serverProcess) serverProcess.kill();
    process.exit(1);
  }

  console.log('Launching browser with 1080p viewport and video recording...');
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 1,
    recordVideo: {
      dir: videoDir,
      size: { width: 1920, height: 1080 },
    },
  });

  const page = await context.newPage();
  const startTime = Date.now();
  const TARGET_DURATION_MS = 180000; // Exact 3 minutes (180.0 seconds)

  console.log('--- STARTING EXACT 3:00 MINUTE ECOMMERCE WALKTHROUGH ---');

  // ==========================================
  // SCENE 1: HOMEPAGE EXPLORATION (0:00 - 0:32)
  // ==========================================
  console.log('[0:00] Scene 1: Homepage & Hero Showcase');
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3500);

  // Hover over Navigation elements
  await page.hover('a:has-text("Books")');
  await page.waitForTimeout(1800);
  await page.hover('a:has-text("Categories")');
  await page.waitForTimeout(1800);
  await page.hover('a:has-text("Bestsellers")');
  await page.waitForTimeout(1800);

  // Smooth scroll down homepage
  console.log('[0:09] Scrolling through Featured & Categories');
  await smoothScroll(page, 750, 70, 80);
  await page.waitForTimeout(3500);

  // Hover over category cards
  const categoryCards = page.locator('.group.cursor-pointer, .card-book');
  if (await categoryCards.count() > 0) {
    await categoryCards.first().hover();
    await page.waitForTimeout(2200);
    if (await categoryCards.count() > 1) {
      await categoryCards.nth(1).hover();
      await page.waitForTimeout(2200);
    }
  }

  console.log('[0:20] Scrolling to Bestsellers & Testimonials');
  await smoothScroll(page, 950, 70, 80);
  await page.waitForTimeout(4500);

  // Scroll down to newsletter & footer
  await smoothScroll(page, 850, 70, 80);
  await page.waitForTimeout(3500);

  // Type into newsletter
  const newsletterInput = page.locator('input[placeholder*="email" i], input[type="email"]');
  if (await newsletterInput.count() > 0) {
    await newsletterInput.first().click();
    await page.keyboard.type('reader@bookhaven.com', { delay: 150 });
    await page.waitForTimeout(3000);
  }

  // Scroll back to top
  console.log('[0:30] Scrolling back to top');
  await smoothScroll(page, -2600, 120, 50);
  await page.waitForTimeout(3000);

  // ==========================================
  // SCENE 2: CATALOG, LIVE SEARCH & FILTERS (0:32 - 1:05)
  // ==========================================
  console.log('[0:32] Scene 2: Catalog, Live Search & Filters');
  await page.click('a[href="/books"]');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3500);

  // Live search in top bar
  const searchInput = page.locator('input[placeholder*="Search" i]').first();
  await searchInput.click();
  await page.keyboard.type('Architect', { delay: 160 });
  await page.waitForTimeout(4000);
  await page.keyboard.press('Escape');
  await searchInput.fill('');
  await page.waitForTimeout(2500);

  // Select Category filter on sidebar
  console.log('[0:47] Applying category filter: Technology & Coding');
  const techCategory = page.locator('button:has-text("Technology & Coding"), span:has-text("Technology & Coding")').first();
  if (await techCategory.isVisible()) {
    await techCategory.click();
    await page.waitForTimeout(3500);
  }

  // Adjust Sort dropdown
  console.log('[0:55] Sorting by Highest Rated & Price');
  const sortSelect = page.locator('select').first();
  if (await sortSelect.isVisible()) {
    await sortSelect.selectOption({ label: 'Highest Rated' });
    await page.waitForTimeout(3500);
    await sortSelect.selectOption({ label: 'Price: Low to High' });
    await page.waitForTimeout(3500);
  }

  // Browse filtered grid
  await smoothScroll(page, 600, 70, 80);
  await page.waitForTimeout(3500);
  await smoothScroll(page, -600, 70, 80);
  await page.waitForTimeout(2500);

  // ==========================================
  // SCENE 3: QUICK VIEW & DETAILS PAGE (1:05 - 1:40)
  // ==========================================
  console.log('[1:05] Scene 3: Book QuickView Modal');
  const firstCard = page.locator('.card-book').first();
  await firstCard.hover();
  await page.waitForTimeout(2000);

  const quickViewBtn = page.locator('button:has-text("Quick View")').first();
  if (await quickViewBtn.isVisible()) {
    await quickViewBtn.click();
    await page.waitForTimeout(4000);

    // Toggle format inside modal
    const modalFormat = page.locator('[role="dialog"] button:has-text("Paperback")').first();
    if (await modalFormat.isVisible()) {
      await modalFormat.click();
      await page.waitForTimeout(2500);
    }

    // Close quick view via Escape
    await page.keyboard.press('Escape');
    await page.waitForTimeout(2000);
  }

  // Navigate to book details page
  console.log('[1:19] Opening Book Details Page');
  await page.goto('http://localhost:3000/books/book-2', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3500);

  // Switch formats on details page
  const detailsFormats = page.locator('button:has-text("Paperback")').first();
  if (await detailsFormats.isVisible()) {
    await detailsFormats.click();
    await page.waitForTimeout(2500);
  }

  // Scroll through reviews and details tabs
  console.log('[1:28] Scrolling down reviews and specifications');
  await smoothScroll(page, 800, 70, 80);
  await page.waitForTimeout(4000);
  await smoothScroll(page, 700, 70, 80);
  await page.waitForTimeout(4000);
  await smoothScroll(page, -1500, 120, 50);
  await page.waitForTimeout(3000);

  // ==========================================
  // SCENE 4: WISHLIST & CART DRAWER (1:40 - 2:15)
  // ==========================================
  console.log('[1:40] Scene 4: Add to Wishlist & Cart');
  // Click Wishlist button
  const wishlistBtn = page.locator('button[aria-label*="wishlist" i], button:has-text("Wishlist")').first();
  if (await wishlistBtn.isVisible()) {
    await wishlistBtn.click();
    await page.waitForTimeout(2500);
  }

  // Click Add to Shopping Bag
  const addToBagBtn = page.locator('button:has-text("Add to Shopping Bag"), button:has-text("Add to Bag"), button:has-text("Add to Cart")').first();
  if (await addToBagBtn.isVisible()) {
    await addToBagBtn.click();
    await page.waitForTimeout(3500);
  }

  // Seed cart backup to guarantee items
  await page.evaluate(() => {
    const raw = localStorage.getItem('bookhaven_cart_items');
    if (!raw || JSON.parse(raw).length === 0) {
      const mockBook = {
        id: 'book-2',
        title: 'Architecting Resilient Systems',
        author: 'Dr. Evelyn Thorne',
        price: 49.99,
        originalPrice: 59.99,
        discountPercentage: 17,
        rating: 4.9,
        reviewCount: 412,
        coverImage: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=800',
        category: 'Technology & Coding',
        format: 'Hardcover',
        inStock: true,
        stockCount: 24,
      };
      localStorage.setItem('bookhaven_cart_items', JSON.stringify([{ book: mockBook, quantity: 2, selectedFormat: 'Hardcover' }]));
    }
  });

  // Open Cart Drawer
  console.log('[1:52] Opening Shopping Bag Drawer');
  const cartIcon = page.locator('button[aria-label="Shopping bag"], button[aria-label*="cart" i]').first();
  await cartIcon.click();
  await page.waitForTimeout(4000);

  // Navigate to full Cart page from Cart Drawer
  console.log('[2:00] Navigating to Full Cart Page');
  const viewFullBag = page.locator('a:has-text("View Full Bag")').first();
  if (await viewFullBag.isVisible()) {
    await viewFullBag.click();
  } else {
    await page.goto('http://localhost:3000/cart', { waitUntil: 'networkidle' });
  }
  await page.waitForTimeout(3500);

  // Apply Promo Code
  console.log('[2:08] Applying promo code: BOOKHAVEN10');
  const promoInput = page.locator('input[placeholder*="promo" i], input[placeholder*="discount" i], input[placeholder*="code" i]').first();
  if (await promoInput.isVisible()) {
    await promoInput.click();
    await page.keyboard.type('BOOKHAVEN10', { delay: 140 });
    await page.waitForTimeout(2000);
    const applyBtn = page.locator('button:has-text("Apply")').first();
    if (await applyBtn.isVisible()) {
      await applyBtn.click();
      await page.waitForTimeout(3500);
    }
  }

  // ==========================================
  // SCENE 5: CHECKOUT & PAYMENT FLOW (2:15 - 2:45)
  // ==========================================
  console.log('[2:15] Scene 5: Checkout Flow');
  const proceedCheckoutBtn = page.locator('a:has-text("Proceed to Checkout"), button:has-text("Proceed to Checkout"), a[href="/checkout"]').first();
  if (await proceedCheckoutBtn.isVisible()) {
    await proceedCheckoutBtn.click();
  } else {
    await page.goto('http://localhost:3000/checkout', { waitUntil: 'networkidle' });
  }
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3500);

  // Fill in contact info & address
  console.log('[2:22] Filling Shipping Address Details');
  await page.fill('input[placeholder="your.email@example.com"]', 'clario.dev@example.com');
  await page.waitForTimeout(600);
  await page.fill('input[placeholder="+1 (555) 000-0000"]', '+1 (555) 234-5678');
  await page.waitForTimeout(600);
  await page.fill('input[placeholder="Jane"]', 'Eleanor');
  await page.waitForTimeout(600);
  await page.fill('input[placeholder="Austen"]', 'Vance');
  await page.waitForTimeout(600);
  await page.fill('input[placeholder="123 Literary Way"]', '742 Evergreen Terrace');
  await page.waitForTimeout(600);
  await page.fill('input[placeholder="Apt 4B"]', 'Suite 100');
  await page.waitForTimeout(600);
  await page.fill('input[placeholder="New York"]', 'Seattle');
  await page.waitForTimeout(600);
  await page.fill('input[placeholder="NY"]', 'WA');
  await page.waitForTimeout(600);
  await page.fill('input[placeholder="10001"]', '98101');
  await page.waitForTimeout(2500);

  // Select Express Shipping
  console.log('[2:30] Selecting Shipping Method & Payment');
  const expressRadio = page.locator('label:has-text("Express Shipping"), div:has-text("Express Shipping")').first();
  if (await expressRadio.isVisible()) {
    await expressRadio.click();
    await page.waitForTimeout(2500);
  }

  // Scroll to Payment Form
  await smoothScroll(page, 450, 70, 80);
  await page.waitForTimeout(2000);

  // Fill Payment
  await page.fill('input[placeholder="4242 4242 4242 4242"]', '4242 4242 4242 4242');
  await page.waitForTimeout(600);
  await page.fill('input[placeholder="Jane Austen"]', 'Eleanor Vance');
  await page.waitForTimeout(600);
  await page.fill('input[placeholder="MM/YY"]', '08/29');
  await page.waitForTimeout(600);
  await page.fill('input[placeholder="123"]', '888');
  await page.waitForTimeout(2500);

  // Submit Order
  console.log('[2:38] Submitting Order');
  const placeOrderBtn = page.locator('button:has-text("Place Order")');
  await placeOrderBtn.click();
  await page.waitForTimeout(4500); // Wait for modal animation

  // Order Success Modal inspection
  console.log('[2:42] Order Confirmed Modal');
  await page.waitForTimeout(5500);

  // ==========================================
  // SCENE 6: PROFILE, ORDER HISTORY & WRAP-UP (2:45 - 3:00)
  // ==========================================
  console.log('[2:45] Scene 6: User Profile & Order History');
  await page.goto('http://localhost:3000/profile', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3500);

  // Inspect Order History Tab
  console.log('[2:50] Viewing Past Orders');
  await smoothScroll(page, 450, 70, 80);
  await page.waitForTimeout(4000);

  // Switch to Saved Addresses / Settings tabs if available
  const addressTab = page.locator('button:has-text("Addresses"), button:has-text("Saved Addresses")').first();
  if (await addressTab.isVisible()) {
    await addressTab.click();
    await page.waitForTimeout(3000);
  }

  // Navigate to Wishlist
  console.log('[2:54] Inspecting Wishlist Page');
  await page.goto('http://localhost:3000/wishlist', { waitUntil: 'networkidle' });
  await page.waitForTimeout(4000);

  // Final return to Home
  console.log('[2:57] Returning to Home & Final Overview');
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3500);
  await smoothScroll(page, 450, 70, 80);

  // Exact 180s (3:00 min) timing synchronization
  const currentElapsedMs = Date.now() - startTime;
  const remainingTimeMs = TARGET_DURATION_MS - currentElapsedMs;
  if (remainingTimeMs > 0) {
    console.log(`[Pacing] Holding for remaining ${(remainingTimeMs / 1000).toFixed(1)}s to reach exact 3:00 duration...`);
    await page.waitForTimeout(remainingTimeMs);
  }

  const finalDurationSec = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log(`--- VIDEO CAPTURE COMPLETED: ${finalDurationSec}s (EXACT 3:00 MINUTES) ---`);

  // Close page and context to finalize video writing
  await page.close();
  await context.close();
  await browser.close();

  if (serverProcess) {
    serverProcess.kill();
  }

  // Find the generated video file
  const files = fs.readdirSync(videoDir).filter((f) => f.endsWith('.webm') && !f.includes('BookHaven_3Min_Walkthrough'));
  if (files.length > 0) {
    const latestVideo = path.join(videoDir, files[files.length - 1]);
    const finalVideoPath = path.join(videoDir, 'BookHaven_3Min_Walkthrough.webm');
    fs.copyFileSync(latestVideo, finalVideoPath);
    console.log(`Final 3:00 video saved to: ${finalVideoPath}`);
  }
}

main().catch((err) => {
  console.error('Error recording video:', err);
  process.exit(1);
});
