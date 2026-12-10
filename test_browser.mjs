import { chromium } from 'playwright';

async function testBrowser() {
  const browser = await chromium.launch({ channel: 'msedge' }).catch(() => chromium.launch());
  console.log('Browser launched successfully!');
  await browser.close();
}

testBrowser().catch(console.error);
