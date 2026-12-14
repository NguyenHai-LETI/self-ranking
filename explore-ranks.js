// Đọc danh sách rank trong dropdown "Required for" (chỉ đọc, không chọn, không lưu)
const { openSession } = require('./session');
const fs = require('fs');
(async () => {
  const { context, page } = await openSession('https://ranking.ntq.solutions/appraisal/5930');
  const calls = [];
  page.on('response', async (r) => {
    if (r.request().method() === 'GET' && r.url().includes('api-dev-ranking') && (r.headers()['content-type'] || '').includes('json')) {
      calls.push({ url: r.url(), body: await r.text().catch(() => '') });
    }
  });
  await page.getByText('VI. Skill Gap Analysis', { exact: true }).first().click();
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(1500);
  await page.locator('.ant-table-thead .ant-select').first().click();
  await page.waitForTimeout(1500);
  const opts = await page.locator('.ant-select-dropdown:visible .ant-select-item-option').allInnerTexts();
  console.log('RANK OPTIONS:', JSON.stringify(opts));
  await page.keyboard.press('Escape');
  fs.mkdirSync('output/explore', { recursive: true });
  fs.writeFileSync('output/explore/rank-calls.json', JSON.stringify(calls, null, 1));
  console.log('API GET gặp:', calls.map((c) => c.url).join('\n'));
  await context.close();
})().catch((e) => { console.error(e); process.exit(1); });
