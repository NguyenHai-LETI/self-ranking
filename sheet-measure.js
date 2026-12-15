// Đo vùng dữ liệu của từng tab (Ctrl+End) - chỉ điều hướng, không copy/export.
const { chromium } = require('playwright');
const path = require('path'); const fs = require('fs');
const { PROFILE_DIR } = require('./session');
const SHEET = '1nk1oG4W5H29pOUvULOeUuT-JIUuQtYa0qpmgYv7jJ3U';
const OUT = path.join(__dirname, 'output', 'sheet');
const TABS = JSON.parse(fs.readFileSync(path.join(OUT, 'tabs.json'), 'utf8'));
(async () => {
  const context = await chromium.launchPersistentContext(PROFILE_DIR, { headless: false, viewport: { width: 1600, height: 900 } });
  const page = context.pages()[0] || (await context.newPage());
  await page.goto(`https://docs.google.com/spreadsheets/d/${SHEET}/edit#gid=${TABS[0].gid}`);
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(5000);
  for (const t of TABS) {
    await page.locator('.docs-sheet-tab', { hasText: t.name }).first().click();
    await page.waitForTimeout(2000);
    await page.mouse.click(300, 400);
    await page.keyboard.press('Control+End');
    await page.waitForTimeout(800);
    const nb = await page.locator('#t-name-box input, input.waffle-name-box').first().inputValue().catch(() => '?');
    await page.keyboard.press('Control+Home');
    console.log(`TAB "${t.name}" gid=${t.gid}: ô cuối = ${nb}`);
  }
  await context.close();
})().catch((e) => { console.error(e); process.exit(1); });
