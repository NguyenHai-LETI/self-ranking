// Khảo sát: nhảy tới vài dòng của tab và chụp ảnh để ước lượng mật độ dữ liệu.
const { chromium } = require('playwright');
const path = require('path'); const fs = require('fs');
const { PROFILE_DIR } = require('./session');
const SHEET = '1nk1oG4W5H29pOUvULOeUuT-JIUuQtYa0qpmgYv7jJ3U';
const OUT = path.join(__dirname, 'output', 'sheet', 'survey'); fs.mkdirSync(OUT, { recursive: true });
const TABS = JSON.parse(fs.readFileSync(path.join(__dirname, 'output', 'sheet', 'tabs.json'), 'utf8'));
const PLAN = { '2. Job Description': [1, 40, 120, 300, 600, 900], 'Danh sách chứng chỉ': [1, 60, 200, 500, 900] };
(async () => {
  const context = await chromium.launchPersistentContext(PROFILE_DIR, { headless: false, viewport: { width: 1600, height: 900 } });
  const page = context.pages()[0] || (await context.newPage());
  await page.goto(`https://docs.google.com/spreadsheets/d/${SHEET}/edit#gid=${TABS[0].gid}`);
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(5000);
  for (const t of TABS.filter((x) => PLAN[x.name])) {
    await page.locator('.docs-sheet-tab', { hasText: t.name }).first().click();
    await page.waitForTimeout(2000);
    for (const r of PLAN[t.name]) {
      const nb = page.locator('#t-name-box input, input.waffle-name-box').first();
      await nb.click(); await nb.fill('A' + r); await nb.press('Enter');
      await page.waitForTimeout(1200);
      await page.screenshot({ path: path.join(OUT, `${t.gid}_r${r}.png`) });
      console.log('chụp', t.name, 'dòng', r);
    }
  }
  await context.close();
})().catch((e) => { console.error(e); process.exit(1); });
