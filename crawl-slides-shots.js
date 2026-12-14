// Duyệt từng slide ở chế độ preview bằng profile đã đăng nhập; chụp ảnh + trích chữ từ DOM. Chỉ đọc.
const { chromium } = require('playwright');
const path = require('path'); const fs = require('fs');
const { PROFILE_DIR } = require('./session');
const DECK = '1RTtciE0Iy_CvQfH6mTTZAUfc04sr8QUlqOsMsOm0GLg';
const OUT = path.join(__dirname, 'output', 'slides');
const IMG = path.join(OUT, 'img'); fs.mkdirSync(IMG, { recursive: true });
const MAX = +process.argv[2] || 300;

(async () => {
  const context = await chromium.launchPersistentContext(PROFILE_DIR, { headless: false, viewport: { width: 1600, height: 900 } });
  const page = context.pages()[0] || (await context.newPage());
  await page.goto(`https://docs.google.com/presentation/d/${DECK}/preview?slide=1`);
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(3500);
  const getText = () => page.evaluate(() => {
    // Gom chữ trong vùng slide: aria-label của các phần tử SVG + textContent
    const root = document.querySelector('.punch-viewer-content') || document.body;
    const labels = [...root.querySelectorAll('[aria-label]')].map((e) => e.getAttribute('aria-label')).filter(Boolean);
    return { labels, text: root.innerText, svg: [...root.querySelectorAll('svg')].map((s) => s.textContent).join('\n') };
  });
  const getNum = () => page.evaluate(() => { const i = document.querySelector('.punch-viewer-nav-page-number-input, input[aria-label*="lide"]'); return i ? i.value : null; });

  const slides = {}; let lastIdx = 0, total = 0, stuck = 0;
  for (let guard = 0; guard < MAX * 6; guard++) {
    await page.waitForTimeout(900);
    const t = await getText();
    const m = (t.labels.find((l) => /^Slide \d+ of \d+/.test(l)) || '').match(/Slide (\d+) of (\d+)/);
    if (!m) { await page.keyboard.press('ArrowRight'); continue; }
    const idx = +m[1]; total = +m[2];
    const rec = (slides[idx] = slides[idx] || { n: idx, labels: [], text: '' });
    for (const l of t.labels) if (!rec.labels.includes(l)) rec.labels.push(l);
    if (t.text.length > rec.text.length) rec.text = t.text;
    await page.screenshot({ path: path.join(IMG, `s${String(idx).padStart(3, '0')}${idx === lastIdx ? '_b' : ''}.png`) });
    stuck = idx === lastIdx ? stuck + 1 : 0;
    if (idx === total && stuck >= 2) break;
    if (idx !== lastIdx) console.log(`slide ${idx}/${total}`);
    lastIdx = idx;
    await page.keyboard.press('ArrowRight');
  }
  const arr = Object.values(slides).sort((a, b) => a.n - b.n);
  console.log('Thu được', arr.length, '/', total, 'slide');
  fs.writeFileSync(path.join(OUT, 'slides.json'), JSON.stringify(arr, null, 1));
  await context.close();
  return;
  fs.writeFileSync(path.join(OUT, 'slides.json'), JSON.stringify(slides, null, 1));
  console.log('Đã chụp', slides.length, 'slide');
  await context.close();
})().catch((e) => { console.error(e); process.exit(1); });
