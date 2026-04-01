const puppeteer = require('puppeteer');

(async () => {
  try {
    const browser = await puppeteer.launch({ headless: "new" });
    const page = await browser.newPage();
    
    // Capture console errors
    page.on('console', msg => {
      if (msg.type() === 'error') {
        console.log('BROWSER ERROR:', msg.text());
      }
    });
    page.on('pageerror', err => {
      console.log('PAGE ERROR:', err.toString());
    });

    // Go to login first
    await page.goto('http://localhost:3000/login');
    await page.type('input[type="email"]', 'admin@bharath.com');
    await page.type('input[type="password"]', 'admin123');
    await Promise.all([
      page.waitForNavigation(),
      page.click('button[type="submit"]')
    ]);

    // Go to online orders
    await page.goto('http://localhost:3000/online-orders');
    await page.waitForTimeout(2000); // wait for render
    
    console.log('Script completed');
    await browser.close();
  } catch (err) {
    console.error('SCRIPT CRASHED:', err);
  }
})();
