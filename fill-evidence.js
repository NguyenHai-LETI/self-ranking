// Điền evidence (ghi chú) cho bản 5930 từ evidence-5930.json. Chỉ xử lý mục có "evidence" khác rỗng.
// Dùng trang /edit (autosave). KHÔNG BAO GIỜ bấm "Request Ranking" (submit) - script không click nút nào ngoài mục sidebar.
// Chạy: node fill-evidence.js [--dry]   (--dry: chỉ in danh sách sẽ điền, không mở trình duyệt)
const fs = require('fs');
const { openSession } = require('./session');

const DRY = process.argv.includes('--dry');
const data = JSON.parse(fs.readFileSync(__dirname + '/evidence-5930.json', 'utf8'));
const ID = data.appraisalId;
const todo = data.items.filter((x) => (x.evidence && x.evidence.trim()) || x.newAnswer);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const norm = (s) => s.replace(/\s+/g, ' ').trim();

console.log(`Tổng ${data.items.length} mục; có evidence để điền: ${todo.length}`);
for (const x of todo) console.log(`  #${x.no} [${x.section}] ${x.item}  ${x.newAnswer ? '| đáp án: ' + x.answer + ' -> ' + x.newAnswer : ''}  ${x.evidence ? '| evidence: ' + x.evidence.slice(0, 60) : ''}`);
if (DRY || !todo.length) process.exit(0);

(async () => {
  const { context, page } = await openSession(`https://ranking.ntq.solutions/appraisal/${ID}/edit`);
  const posts = [];
  page.on('response', async (r) => {
    if (r.request().method() === 'POST' && r.url().includes(`/appraisals/${ID}`) && !r.url().includes('simulate')) {
      posts.push({ body: r.request().postData() || '', status: r.status() });
    }
  });

  const results = [];
  const bySection = {};
  for (const x of todo) (bySection[x.section] ||= []).push(x);

  for (const [section, items] of Object.entries(bySection)) {
    await page.goto(`https://ranking.ntq.solutions/appraisal/${ID}/edit`, { waitUntil: 'domcontentloaded' });
    await page.getByText(section, { exact: true }).first().waitFor({ timeout: 30000 });
    await page.getByText(section, { exact: true }).first().click();
    await page.waitForLoadState('networkidle').catch(() => {});
    await page.waitForTimeout(1500);

    for (const x of items) {
      const rows = page.locator('tr:has(textarea[id^="evidence_"])');
      const n = await rows.count();
      let target = null;
      for (let i = 0; i < n; i++) {
        const t = await rows.nth(i).locator('.table-map-level__item_info').first().evaluate((el) => el.closest('td').innerText).catch(() => '');
        if (norm(t) === x.item) { target = rows.nth(i); break; }
      }
      if (!target) { results.push({ no: x.no, ok: false, why: 'không tìm thấy dòng' }); console.log(`  #${x.no} KHÔNG TÌM THẤY: ${x.item}`); continue; }
      let ok = true;
      if (x.newAnswer) {
        const sel = target.locator('.ant-select:not(.ant-select-disabled)').first();
        const b0 = posts.length;
        await sel.click();
        await page.locator('.ant-select-dropdown:visible .ant-select-item-option', { hasText: new RegExp('^' + esc(x.newAnswer)) }).first().click();
        let okA = false;
        for (let k = 0; k < 20 && !okA; k++) { await page.waitForTimeout(500); okA = posts.slice(b0).some((p) => p.status === 200); }
        console.log(`  #${x.no} ${okA ? 'OK ' : 'LỖI'} đổi đáp án -> ${x.newAnswer}  ${x.item}`);
        ok = ok && okA;
      }
      if (x.evidence && x.evidence.trim()) {
        const ta = target.locator('textarea[id^="evidence_"]').first();
        const before = posts.length;
        await ta.click();
        await ta.fill(x.evidence);
        await ta.blur();
        let okE = false;
        for (let k = 0; k < 20 && !okE; k++) {
          await page.waitForTimeout(500);
          okE = posts.slice(before).some((p) => p.status === 200 && p.body.includes(JSON.stringify(x.evidence).slice(1, -1)));
        }
        console.log(`  #${x.no} ${okE ? 'OK ' : 'LỖI'} evidence  ${x.item}`);
        ok = ok && okE;
      }
      results.push({ no: x.no, ok, why: ok ? '' : 'không thấy request lưu thành công' });
    }
  }

  // Kiểm tra lại sau khi tải lại trang
  console.log('\nKiểm tra lại sau reload...');
  let bad = 0;
  for (const [section, items] of Object.entries(bySection)) {
    await page.goto(`https://ranking.ntq.solutions/appraisal/${ID}/edit`, { waitUntil: 'domcontentloaded' });
    await page.getByText(section, { exact: true }).first().waitFor({ timeout: 30000 });
    await page.getByText(section, { exact: true }).first().click();
    await page.waitForLoadState('networkidle').catch(() => {});
    await page.waitForTimeout(1500);
    for (const x of items) {
      const rows = page.locator('tr:has(textarea[id^="evidence_"])');
      const n = await rows.count();
      let val = null, ansNow = null;
      for (let i = 0; i < n; i++) {
        const t = await rows.nth(i).locator('.table-map-level__item_info').first().evaluate((el) => el.closest('td').innerText).catch(() => '');
        if (norm(t) === x.item) {
          val = await rows.nth(i).locator('textarea[id^="evidence_"]').first().inputValue();
          ansNow = norm(await rows.nth(i).locator('.ant-select:not(.ant-select-disabled)').first().innerText());
          break;
        }
      }
      const evOk = !(x.evidence && x.evidence.trim()) || (val !== null && norm(val) === norm(x.evidence));
      const ansOk = !x.newAnswer || (ansNow !== null && ansNow.startsWith(x.newAnswer));
      const same = evOk && ansOk;
      if (!same) { bad++; console.log(`  #${x.no} KHÔNG KHỚP: ${x.item} (evidence: ${val === null ? 'không thấy dòng' : val.slice(0, 40)} | đáp án: ${ansNow})`); }
    }
  }
  console.log(bad ? `Có ${bad} mục không khớp.` : 'Tất cả evidence đã lưu và khớp sau reload.');
  fs.writeFileSync('output/fill-evidence-log.json', JSON.stringify({ results, posts: posts.length }, null, 1));
  await context.close();
})().catch((e) => { console.error(e); process.exit(1); });
