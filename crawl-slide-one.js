// Lấy riêng một slide theo số thứ tự: node crawl-slide-one.js 38
const { chromium } = require('playwright');
const path = require('path'); const fs = require('fs');
const { PROFILE_DIR } = require('./session');
const DECK = '1RTtciE0Iy_CvQfH6mTTZAUfc04sr8QUlqOsMsOm0GLg';
const N = +process.argv[2];
const OUT = path.join(__dirname, 'output', 'slides');
(async () => {
  const context = await chromium.launchPersistentContext(PROFILE_DIR, { headless: false, viewport: { width: 1600, height: 900 } });
  const page = context.pages()[0] || (await context.newPage());
  await page.goto(`https://docs.google.com/presentation/d/${DECK}/preview?slide=${N}`);
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(3500);
  const t = await page.evaluate(() => {
    const root = document.querySelector('.punch-viewer-content') || document.body;
    return { labels: [...root.querySelectorAll('[aria-label]')].map((e) => e.getAttribute('aria-label')).filter(Boolean), text: root.innerText };
  });
  const m = (t.labels.find((l) => /^Slide \d+ of/.test(l)) || '').match(/Slide (\d+)/);
  console.log('Đang ở slide', m && m[1]);
  await page.screenshot({ path: path.join(OUT, 'img', `s${String(N).padStart(3, '0')}.png`) });
  const f = path.join(OUT, 'slides.json');
  const all = JSON.parse(fs.readFileSync(f, 'utf8'));
  if (m && +m[1] === N && !all.some((x) => x.n === N)) { all.push({ n: N, labels: t.labels, text: t.text }); all.sort((a, b) => a.n - b.n); fs.writeFileSync(f, JSON.stringify(all, null, 1)); console.log('Đã thêm slide', N); }
  await context.close();
})().catch((e) => { console.error(e); process.exit(1); });
