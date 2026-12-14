// Chạy: node crawl-old.js
// Crawl bản đánh giá cũ (2025, employeeReviewInfoId=5708) - CHỈ ĐỌC, không bấm Edit/Delete/Submit.
const { openSession } = require('./session');
const fs = require('fs');
const path = require('path');

const ID = process.argv[2] || '5708';
const URL_ = `https://ranking.ntq.solutions/appraisal/${ID}`;
const OUT = path.join(__dirname, 'output', `old-${ID}`);
const API = path.join(OUT, 'api');
fs.mkdirSync(API, { recursive: true });

const slug = (s) => s.replace(/^https?:\/\//, '').replace(/[^a-z0-9]+/gi, '_').slice(0, 100);

(async () => {
  const { context, page } = await openSession(URL_);

  let n = 0; const seen = new Set(); let recording = false;
  context.on('response', async (resp) => {
    try {
      if (!recording) return;
      const req = resp.request();
      if (!['xhr', 'fetch'].includes(req.resourceType())) return;
      if (!new URL(resp.url()).hostname.endsWith('ntq.solutions')) return;
      if (!(resp.headers()['content-type'] || '').includes('json')) return;
      const key = req.method() + resp.url() + (req.postData() || '');
      if (seen.has(key)) return; seen.add(key);
      const body = await resp.text();
      let data; try { data = JSON.parse(body); } catch { data = body; }
      fs.writeFileSync(path.join(API, `${String(++n).padStart(3, '0')}_${req.method()}_${slug(resp.url())}.json`),
        JSON.stringify({ url: resp.url(), method: req.method(), status: resp.status(), requestBody: req.postData() || null, data }, null, 2));
    } catch {}
  });

  recording = true;
  await page.goto(URL_, { waitUntil: 'domcontentloaded' });
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(1500);

  const extract = () => page.evaluate(() => ({
    url: location.href,
    title: document.title,
    text: document.body.innerText,
    tables: [...document.querySelectorAll('table')].map((t) =>
      [...t.querySelectorAll('tr')].map((tr) => [...tr.querySelectorAll('th,td')].map((c) => c.innerText.trim()))),
  }));
  const scrollAll = () => page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 150)); }
    window.scrollTo(0, 0);
  });

  const snaps = [];
  const snap = async (label) => {
    await scrollAll();
    await page.waitForLoadState('networkidle').catch(() => {});
    const d = await extract();
    snaps.push({ label, ...d });
    const f = path.join(OUT, `snap_${String(snaps.length).padStart(2, '0')}_${slug(label)}`);
    fs.writeFileSync(f + '.html', await page.content());
    await page.screenshot({ path: f + '.png', fullPage: true }).catch(() => {});
    console.log(`  snapshot: ${label} (${d.tables.length} bảng)`);
  };

  await snap('initial');

  // Duyệt từng mục ở sidebar (chỉ click điều hướng, không click nút hành động)
  const SECTIONS = ['II. Project', '1. Proposal', '2. Specification', '3. Design', '4. Code', '5. Test',
    '6. Technical issue', '7. Setup Environment', '8. Other Tasks', '1. Methodology', '2. Technology',
    '3. Soft Skill', '4. Cetification', '5. Year of Experiences', 'V. Summary', 'VI. Skill Gap Analysis', 'VII. Assessment History'];
  for (const label of SECTIONS) {
    const el = page.getByText(label, { exact: true }).first();
    if (!(await el.isVisible().catch(() => false))) { console.warn('  không thấy mục:', label); continue; }
    await el.click().catch((e) => console.warn('  click lỗi', label, e.message));
    await page.waitForLoadState('networkidle').catch(() => {});
    await page.waitForTimeout(1000);
    await snap(label);
  }

  fs.writeFileSync(path.join(OUT, 'snapshots.json'), JSON.stringify(snaps, null, 2));
  console.log(`\nXong. ${snaps.length} snapshot, ${n} API response. Kết quả: ${OUT}`);
  await context.close();
})().catch((e) => { console.error(e); process.exit(1); });
