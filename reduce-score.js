// Hạ đáp án Self Assessment của bản 5930 theo từng bước, đọc lại điểm/rank sau mỗi bước, dừng khi rank xuống SE02.
// CHỈ LƯU (autosave của trang). KHÔNG BAO GIỜ bấm "Request Ranking".
const { openSession } = require('./session');
const fs = require('fs');

const ID = '5930';
const VIEW = `https://ranking.ntq.solutions/appraisal/${ID}`;
// [mục, tên item (chứa), tiền tố đáp án mới]
const STEPS = [
  { name: '8. Thực hiện code chức năng L3 -> L2', changes: [['4. Code', 'Thực hiện code chức năng', 'L2.']] },
  { name: '9. Refactor code L2 -> L1', changes: [['4. Code', 'Thực hiện refactor code theo Engineering Process', 'L1.']] },
  { name: '10. Functional tests L2 -> L1', changes: [['5. Test', 'Thực hiện Functional tests', 'L1.']] },
];

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

(async () => {
  const { context, page } = await openSession(VIEW);
  const writes = [];
  page.on('request', (r) => {
    if (r.method() !== 'GET' && r.url().includes('api-dev-ranking')) writes.push(`${r.method()} ${(r.postData() || '').slice(0, 160)}`);
  });
  page.on('response', (r) => { if (r.request().method() !== 'GET' && r.url().includes('api-dev-ranking')) writes.push(`  -> ${r.status()}`); });

  async function readScore() {
    await page.goto(VIEW, { waitUntil: 'domcontentloaded' });
    await page.getByText('V. Summary', { exact: true }).first().waitFor();
    const [resp] = await Promise.all([
      page.waitForResponse((r) => r.url().includes(`/summaries/${ID}/overall`), { timeout: 20000 }),
      page.getByText('V. Summary', { exact: true }).first().click(),
    ]);
    const body = await resp.json();
    const j = Array.isArray(body) ? body : body.data;
    const self = j[0].contents.SELF;
    return { point: self.point, rank: self.rank };
  }

  const base = await readScore();
  console.log(`BAN DAU: ${base.point} -> ${base.rank}`);
  const log = [{ step: 'ban dau', ...base }];

  for (const step of STEPS) {
    await page.goto(`${VIEW}/edit`, { waitUntil: 'domcontentloaded' });
    await page.waitForLoadState('networkidle').catch(() => {});
    let current = '';
    for (const [section, item, optPrefix] of step.changes) {
      if (section !== current) {
        await page.getByText(section, { exact: true }).first().click();
        await page.waitForLoadState('networkidle').catch(() => {});
        await page.waitForTimeout(1500);
        current = section;
      }
      const row = page.locator('tr:has(.ant-select)', { hasText: item }).first();
      const sel = row.locator('.ant-select:not(.ant-select-disabled)').first();
      const before = (await sel.innerText()).trim().replace(/\s+/g, ' ');
      await sel.click();
      await page.locator('.ant-select-dropdown:visible .ant-select-item-option', { hasText: new RegExp('^' + esc(optPrefix)) }).first().click();
      await page.waitForTimeout(1500);
      console.log(`  [${section}] ${item}: "${before}" -> "${(await sel.innerText()).trim().replace(/\s+/g, ' ')}"`);
    }
    await page.waitForTimeout(1500);
    const s = await readScore();
    console.log(`SAU BUOC ${step.name}: ${s.point} (${(s.point - log[log.length - 1].point).toFixed(2)}) -> ${s.rank}`);
    log.push({ step: step.name, ...s });
    if (/SE02/.test(s.rank) || /SE01/.test(s.rank)) { console.log('Đã xuống dưới SE03, dừng.'); break; }
  }
  fs.writeFileSync('output/reduction-log-3.json', JSON.stringify({ log, writes }, null, 1));
  console.log('Số request ghi:', writes.filter((w) => !w.startsWith('  ')).length, '| lỗi:', writes.filter((w) => w.startsWith('  ->') && !w.includes('200')).length);
  await context.close();
})().catch((e) => { console.error(e); process.exit(1); });
