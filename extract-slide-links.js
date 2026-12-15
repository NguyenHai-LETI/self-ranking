// Liệt kê các hyperlink trong một slide: node extract-slide-links.js 16
const { chromium } = require('playwright');
const { PROFILE_DIR } = require('./session');
const DECK = '1RTtciE0Iy_CvQfH6mTTZAUfc04sr8QUlqOsMsOm0GLg';
const N = +process.argv[2];
(async () => {
  const context = await chromium.launchPersistentContext(PROFILE_DIR, { headless: false, viewport: { width: 1600, height: 900 } });
  const page = context.pages()[0] || (await context.newPage());
  await page.goto(`https://docs.google.com/presentation/d/${DECK}/preview?slide=${N}`);
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(3500);
  const links = await page.evaluate(() => [...document.querySelectorAll('a[href], [xlink\\:href], a')].map((a) => ({
    text: (a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 100),
    href: a.getAttribute('href') || a.getAttribute('xlink:href') || '',
  })).filter((l) => l.href && !l.href.startsWith('#') && !/^javascript/.test(l.href)));
  console.log(JSON.stringify(links, null, 1));
  await context.close();
})().catch((e) => { console.error(e); process.exit(1); });
