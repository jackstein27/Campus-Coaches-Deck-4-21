const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({
    executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome',
  });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1920, height: 1080 });

  const filePath = path.resolve(__dirname, 'project/Campus Coaches Deck.html');
  await page.goto('file://' + filePath);

  // Wait for fonts and images to load
  await page.waitForTimeout(2000);

  const stage = await page.$('deck-stage');
  const slideCount = await page.evaluate(() => {
    return document.querySelector('deck-stage').length;
  });

  console.log(`Found ${slideCount} slides`);

  const outDir = path.join(__dirname, 'slide_screenshots');
  fs.mkdirSync(outDir, { recursive: true });

  for (let i = 0; i < slideCount; i++) {
    await page.evaluate((idx) => {
      document.querySelector('deck-stage').goTo(idx);
    }, i);
    await page.waitForTimeout(300);
    const imgPath = path.join(outDir, `slide_${String(i).padStart(2, '0')}.png`);
    await page.screenshot({ path: imgPath, clip: { x: 0, y: 0, width: 1920, height: 1080 } });
    console.log(`Captured slide ${i + 1}/${slideCount} → ${imgPath}`);
  }

  await browser.close();
  console.log('Done');
})();
