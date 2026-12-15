// Chụp ảnh các tab Google Sheet theo từng màn hình (cuộn dọc + ngang). Chỉ xem, không copy/export.
const { chromium } = require('playwright');
const path = require('path'); const fs = require('fs');
const { PROFILE_DIR } = require('./session');
const SHEET = '1nk1oG4W5H29pOUvULOeUuT-JIUuQtYa0qpmgYv7jJ3U';
const OUT = path.join(__dirname, 'output', 'sheet', 'shots'); fs.mkdirSync(OUT, { recursive: true });
const TABS = JSON.parse(fs.readFileSync(path.join(__dirname, 'output', 'sheet', 'tabs.json'), 'utf8'));
// maxV: số ảnh dọc tối đa; views: vị trí cuộn ngang (0 = trái, 'end' = phải)
const CFG = {
  '1. Career Path': { maxV: 2, views: [0, 'end'] },
  '2. Job Description': { maxV: 9, views: [0, 'end'] },
  '3. Definition': { maxV: 5, views: [0, 'end'] },
  'Danh sách chứng chỉ': { maxV: 7, views: [0] },
};
const only = process.argv[2]; // tuỳ chọn: chỉ chụp một tab theo tên
(async () => {
  const context = await chromium.launchPersistentContext(PROFILE_DIR, { headless: false, viewport: { width: 1600, height: 900 } });
  const page = context.pages()[0] || (await context.newPage());
  await page.goto(`https://docs.google.com/spreadsheets/d/${SHEET}/edit#gid=${TABS[0].gid}`);
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(5000);
  const scroller = (axis) => page.evaluate((ax) => { const e = document.querySelector('.native-scrollbar-' + ax); return e ? { pos: ax === 'y' ? e.scrollTop : e.scrollLeft, max: ax === 'y' ? e.scrollHeight - e.clientHeight : e.scrollWidth - e.clientWidth } : null; }, axis);
  const setScroll = (axis, v) => page.evaluate(({ ax, v }) => { const e = document.querySelector('.native-scrollbar-' + ax); if (e) { if (ax === 'y') e.scrollTop = v; else e.scrollLeft = v; } }, { ax: axis, v });
  for (const t of TABS) {
    if (only && t.name !== only) continue;
    const c = CFG[t.name];
    await page.locator('.docs-sheet-tab', { hasText: t.name }).first().click();
    await page.waitForTimeout(2500);
    const tag = t.name.replace(/[^\p{L}\p{N}]+/gu, '_');
    for (let hi = 0; hi < c.views.length; hi++) {
      await setScroll('x', 0); await setScroll('y', 0); await page.waitForTimeout(800);
      const sx = await scroller('x');
      if (c.views[hi] === 'end') { if (!sx || sx.max < 20) continue; await setScroll('x', sx.max); }
      await page.waitForTimeout(800);
      let lastY = -1;
      for (let v = 0; v < c.maxV; v++) {
        const sy = await scroller('y');
        await page.screenshot({ path: path.join(OUT, `${tag}_h${hi}_v${String(v).padStart(2, '0')}.png`) });
        console.log(`${t.name} h${hi} v${v} y=${sy && Math.round(sy.pos)}/${sy && Math.round(sy.max)}`);
        if (!sy || sy.pos === lastY || sy.pos >= sy.max) break;
        lastY = sy.pos;
        await setScroll('y', sy.pos + 560);
        await page.waitForTimeout(700);
      }
    }
  }
  await context.close();
})().catch((e) => { console.error(e); process.exit(1); });
