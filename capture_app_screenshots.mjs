import { chromium } from 'playwright';
import { spawn } from 'child_process';
import http from 'http';

function checkServer(port) {
  return new Promise((resolve) => {
    const req = http.get(`http://localhost:${port}`, (res) => {
      resolve(true);
    });
    req.on('error', () => resolve(false));
    req.setTimeout(1000, () => {
      req.destroy();
      resolve(false);
    });
  });
}

async function main() {
  console.log('Checking if preview or dev server is running on port 3000...');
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

  console.log('Connected to http://localhost:3000. Launching browser...');
  const browser = await chromium.launch({ channel: 'msedge' });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });

  const page = await context.newPage();

  // Helper to seed cart
  const seedCart = async () => {
    await page.evaluate(() => {
      const mockBook1 = {
        id: 'book-1',
        title: 'The Echo of Silent Stars',
        author: 'Seraphina Vance',
        price: 24.99,
        originalPrice: 29.99,
        discountPercentage: 17,
        rating: 4.8,
        reviewCount: 328,
        coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800',
        category: 'Sci-Fi & Fantasy',
        format: 'Hardcover',
        inStock: true,
        stockCount: 38,
      };
      const mockBook2 = {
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
      const cartItems = [
        { book: mockBook1, quantity: 1, selectedFormat: 'Hardcover' },
        { book: mockBook2, quantity: 1, selectedFormat: 'Hardcover' },
      ];
      localStorage.setItem('bookhaven_cart_items', JSON.stringify(cartItems));
    });
  };

  // 1. Home Page Screenshot
  console.log('Capturing Screenshot 1: Home Page...');
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  await seedCart();
  await page.waitForTimeout(800);
  await page.screenshot({ path: 'screenshot_1_home.png' });

  // 2. Shopping Bag Drawer on Books Page
  console.log('Capturing Screenshot 2: Books page with Cart Drawer...');
  await page.goto('http://localhost:3000/books?category=Technology%20%26%20Coding', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);

  // Click shopping bag icon in navbar to open drawer
  await page.click('button[aria-label="Shopping bag"]');
  await page.waitForTimeout(700);
  await page.screenshot({ path: 'screenshot_2_cart_drawer.png' });

  // 3. Checkout Page Screenshot
  console.log('Capturing Screenshot 3: Checkout Page...');
  await page.goto('http://localhost:3000/checkout', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);

  // Fill in contact info and address by placeholder
  await page.fill('input[placeholder="your.email@example.com"]', 'devtech@gamil.com');
  await page.fill('input[placeholder="+1 (555) 000-0000"]', '+1 (555) 000-0000');
  await page.fill('input[placeholder="Jane"]', 'devtech');
  await page.fill('input[placeholder="Austen"]', 'Austen');
  await page.fill('input[placeholder="123 Literary Way"]', '123 Literary Way');
  await page.fill('input[placeholder="Apt 4B"]', 'Apt 4B');
  await page.fill('input[placeholder="New York"]', 'New York');
  await page.fill('input[placeholder="NY"]', 'NY');
  await page.fill('input[placeholder="10001"]', '10001');

  await page.waitForTimeout(600);
  await page.screenshot({ path: 'screenshot_3_checkout.png' });

  // 4. Order Confirmation Modal Screenshot
  console.log('Capturing Screenshot 4: Order Confirmation Modal...');
  await page.fill('input[placeholder="4242 4242 4242 4242"]', '4242 4242 4242 4242');
  await page.fill('input[placeholder="Jane Austen"]', 'devtech Austen');
  await page.fill('input[placeholder="MM/YY"]', '12/28');
  await page.fill('input[placeholder="123"]', '123');

  // Click place order button
  const placeOrderBtn = page.locator('button:has-text("Place Order")');
  await placeOrderBtn.click();
  await page.waitForTimeout(1800); // Wait for mock order processing and modal to appear

  await page.screenshot({ path: 'screenshot_4_order_confirmed.png' });

  console.log('All 4 screenshots captured successfully!');
  await browser.close();

  if (serverProcess) {
    serverProcess.kill();
  }
}

main().catch(console.error);
