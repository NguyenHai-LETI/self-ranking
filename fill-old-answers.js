// Điền lại các đáp án Self Assessment của bản cũ (5708) vào bản mới (5930) cho những mục đang khác nhau.
// CHỈ LƯU (autosave của trang) - KHÔNG BAO GIỜ bấm "Request Ranking" (submit).
const { openSession } = require('./session');

const ID = '5930';
// Các mục cần đưa về đáp án bản cũ: [mục sidebar, số dòng, đáp án]
const TODO = [
  ...[0, 1, 2].map((i) => ['1. Proposal', i, 'Chưa thực hiện']),
  ...[0, 1, 2].map((i) => ['2. Specification', i, 'Chưa thực hiện']),
];

(async () => {
  const { context, page } = await openSession(`https://ranking.ntq.solutions/appraisal/${ID}`);

  // Ghi lại mọi request ghi dữ liệu để biết trang có tự lưu không
  const writes = [];
  page.on('request', (r) => {
    if (r.method() !== 'GET' && r.url().includes('ntq.solutions')) writes.push(`${r.method()} ${r.url()} ${(r.postData() || '').slice(0, 200)}`);
  });
  page.on('response', async (r) => {
    if (r.request().method() !== 'GET' && r.url().includes('ntq.solutions')) writes.push(`  -> ${r.status()}`);
  });

  await page.getByRole('button', { name: 'Edit', exact: true }).first().click();
  await page.waitForURL(/\/edit$/);
  await page.waitForLoadState('networkidle').catch(() => {});

  let current = '';
  for (const [section, row, label] of TODO) {
    if (section !== current) {
      await page.getByText(section, { exact: true }).first().click();
      await page.waitForLoadState('networkidle').catch(() => {});
      await page.waitForTimeout(1500);
      current = section;
    }
    // Cột "Self Assessment" là ô select đầu tiên trong mỗi dòng của bảng (cột Assessor bị disable)
    const sel = page.locator('tr:has(.ant-select)').nth(row).locator('.ant-select:not(.ant-select-disabled)').first();
    const before = (await sel.innerText()).trim();
    if (before === label) { console.log(`[${section} #${row}] đã là "${label}", bỏ qua`); continue; }
    await sel.click();
    await page.locator('.ant-select-dropdown:visible .ant-select-item-option', { hasText: label }).first().click();
    await page.waitForTimeout(1500);
    console.log(`[${section} #${row}] "${before}" -> "${(await sel.innerText()).trim()}"`);
  }

  await page.waitForTimeout(2000);
  console.log('\nRequest ghi dữ liệu đã gửi:', writes.length ? '\n' + writes.join('\n') : '(không có - trang KHÔNG tự lưu)');
  await context.close();
})().catch((e) => { console.error(e); process.exit(1); });
