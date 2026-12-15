// Chỉ ĐỌC: duyệt từng mục của bản 5930 (trang xem), hover icon "i" cạnh tên item để lấy tooltip,
// kèm đáp án + evidence của member. Không sửa gì, không bấm Edit/Request Ranking.
const { openSession } = require('./session');
const fs = require('fs');

const ID = process.argv[2] || '5930';
const VIEW = `https://ranking.ntq.solutions/appraisal/${ID}`;
const ALL_SECTIONS = [
  '1. Proposal', '2. Specification', '3. Design', '4. Code', '5. Test', '6. Technical issue',
  '7. Setup Environment', '8. Other Tasks', '1. Methodology', '2. Technology', '3. Soft Skill',
  '4. Cetification', '5. Year of Experiences',
];

const ONLY = process.argv.slice(3);
const SECTIONS = ONLY.length ? ONLY : ALL_SECTIONS;
const OUTF = `output/item-info-${ID}.json`;
const prev = ONLY.length && fs.existsSync(OUTF) ? JSON.parse(fs.readFileSync(OUTF, 'utf8')).filter((x) => !ONLY.includes(x.section)) : [];

(async () => {
  const { context, page: page0 } = await openSession(VIEW);
  let page = page0;
  const all = [...prev];
  async function doSection(section) {
    const rows = [];
    await page.goto(VIEW, { waitUntil: 'domcontentloaded' });
    await page.getByText(section, { exact: true }).first().waitFor();
    await page.getByText(section, { exact: true }).first().click();
    await page.waitForLoadState('networkidle').catch(() => {});
    await page.waitForTimeout(1200);
    const icons = page.locator('.table-map-level__item_info');
    const n = await icons.count();
    console.log(`${section}: ${n} icon`);
    for (let i = 0; i < n; i++) {
      const icon = icons.nth(i);
      await icon.scrollIntoViewIfNeeded();
      const row = await icon.evaluate((el) => {
        const td = el.closest('td');
        const tr = td.parentElement;
        const cells = [...tr.children];
        const idx = cells.indexOf(td);
        const val = (c) => {
          if (!c) return '';
          const f = c.querySelector('textarea,input');
          return (f && f.value !== undefined && f.value !== '' ? f.value : c.innerText).trim();
        };
        const grp = cells.slice(0, idx).map((c) => c.innerText.trim()).join(' / ');
        return { group: grp, item: td.innerText.trim(), answer: val(cells[idx + 1]), evidence: val(cells[idx + 2]) };
      });
      await icon.hover();
      await page.waitForTimeout(400);
      const tip = await page.locator('.ant-tooltip:not(.ant-tooltip-hidden), .ant-popover:not(.ant-popover-hidden)').last().innerText().catch(() => '');
      rows.push({ section, ...row, tooltip: tip.trim() });
    }
    return rows;
  }
  for (const section of SECTIONS) {
    for (let attempt = 1; attempt <= 3; attempt++) {
      try { all.push(...(await doSection(section))); break; }
      catch (e) {
        console.log(`  lỗi (${attempt}): ${String(e.message).split('\n')[0]}`);
        if (attempt === 3) throw e;
        page = await context.newPage();
      }
    }
    fs.writeFileSync(`output/item-info-${ID}.json`, JSON.stringify(all, null, 1));
  }
  fs.writeFileSync(`output/item-info-${ID}.json`, JSON.stringify(all, null, 1));
  console.log('Tổng:', all.length, '| evidence N/A:', all.filter((x) => /^N\/?A$/i.test(x.evidence)).length);
  await context.close();
})().catch((e) => { console.error(e); process.exit(1); });
