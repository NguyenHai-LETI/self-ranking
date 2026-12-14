// Thăm dò UI Edit của mục Proposal (bản 5930). KHÔNG lưu, KHÔNG submit.
const { openSession } = require('./session');
const path = require('path');
const fs = require('fs');
const OUT = path.join(__dirname, 'output', 'explore');
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const { context, page } = await openSession('https://ranking.ntq.solutions/appraisal/5930');
  await page.getByText('1. Proposal', { exact: true }).first().click();
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(OUT, '1_before_edit.png'), fullPage: true });

  const btns = await page.locator('button').evaluateAll((els) => els.map((e) => ({ text: e.innerText.trim(), disabled: e.disabled, cls: e.className.slice(0, 60) })));
  console.log('BUTTONS (trước Edit):', JSON.stringify(btns));

  await page.getByRole('button', { name: 'Edit', exact: true }).first().click();
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(4000);
  console.log('URL sau Edit:', page.url());
  await page.screenshot({ path: path.join(OUT, '2_after_edit.png'), fullPage: false });
  await page.getByText('1. Proposal', { exact: true }).first().click();
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(2500);
  await page.screenshot({ path: path.join(OUT, '3_edit_proposal.png'), fullPage: true });
  const btns2 = await page.locator('button').evaluateAll((els) => els.map((e) => ({ text: e.innerText.trim(), disabled: e.disabled })));
  console.log('BUTTONS (sau Edit):', JSON.stringify(btns2));
  const ctrls = await page.evaluate(() => [...document.querySelectorAll('select, input, textarea, [role=combobox], .ant-select')].map((e) => ({ tag: e.tagName, cls: (e.className || '').toString().slice(0, 50), val: e.value ?? '', ph: e.placeholder || '' })));
  console.log('CONTROLS:', JSON.stringify(ctrls));
  fs.writeFileSync(path.join(OUT, 'edit.html'), await page.content());
  console.log('Đã thăm dò xong, chưa lưu gì. Đóng trình duyệt.');
  await context.close();
})().catch((e) => { console.error(e); process.exit(1); });
