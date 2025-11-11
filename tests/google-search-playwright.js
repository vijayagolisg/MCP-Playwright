const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  await page.goto('https://google.com');
  // Accept cookies if the dialog appears
  try {
    const acceptButton = await page.waitForSelector('button:has-text("Accept all")', { timeout: 3000 });
    if (acceptButton) await acceptButton.click();
  } catch (e) {}
  await page.fill('input[name="q"]', 'playwright');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(5000); // Wait for results to load
  // await browser.close(); // Uncomment to close browser after search
})();
