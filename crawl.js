// Chạy: node crawl.js   (hoặc npm run crawl)
// Trình duyệt mở ở chế độ headed. Bạn tự đăng nhập, xong quay lại terminal nhấn Enter.
const { openSession } = require('./session');
const fs = require('fs');
const path = require('path');

const START_URL = 'https://ranking.ntq.solutions/appraisal';
const ORIGIN = new URL(START_URL).origin;
const OUT_DIR = path.join(__dirname, 'output');
const API_DIR = path.join(OUT_DIR, 'api');
const PAGES_DIR = path.join(OUT_DIR, 'pages');
const MAX_PAGES = 200; // giới hạn số trang để tránh crawl vô hạn

const slug = (s) => s.replace(/^https?:\/\//, '').replace(/[^a-z0-9]+/gi, '_').slice(0, 120) || 'index';
(async () => {
  for (const d of [OUT_DIR, API_DIR, PAGES_DIR]) fs.mkdirSync(d, { recursive: true });

  const { context, page } = await openSession(START_URL);

  // Bắt toàn bộ response JSON/API (thường là nguồn dữ liệu thật của trang)
  let apiCount = 0;
  const seenApi = new Set();
  context.on('response', async (resp) => {
    try {
      const req = resp.request();
      if (!['xhr', 'fetch'].includes(req.resourceType())) return;
      if (!new URL(resp.url()).hostname.endsWith('ntq.solutions')) return; // bỏ Google/đăng nhập
      const ct = resp.headers()['content-type'] || '';
      if (!ct.includes('json')) return;
      const body = await resp.text();
      const key = req.method() + ' ' + resp.url() + ' ' + (req.postData() || '');
      if (seenApi.has(key)) return;
      seenApi.add(key);
      const file = path.join(API_DIR, `${String(++apiCount).padStart(4, '0')}_${req.method()}_${slug(resp.url())}.json`);
      let data; try { data = JSON.parse(body); } catch { data = body; }
      fs.writeFileSync(file, JSON.stringify({ url: resp.url(), method: req.method(), status: resp.status(), requestBody: req.postData() || null, data }, null, 2));
    } catch { /* response đã bị huỷ, bỏ qua */ }
  });

  // Cuộn hết trang để load lazy content
  async function autoScroll(p) {
    await p.evaluate(async () => {
      await new Promise((resolve) => {
        let last = -1, same = 0;
        const t = setInterval(() => {
          window.scrollBy(0, 800);
          const h = document.documentElement.scrollHeight;
          same = h === last ? same + 1 : 0;
          last = h;
          if (same >= 3) { clearInterval(t); window.scrollTo(0, 0); resolve(); }
        }, 250);
      });
    });
  }

  // Lấy dữ liệu của trang hiện tại
  async function extract(p) {
    return p.evaluate(() => {
      const tables = [...document.querySelectorAll('table')].map((t) =>
        [...t.querySelectorAll('tr')].map((tr) => [...tr.querySelectorAll('th,td')].map((c) => c.innerText.trim()))
      );
      const links = [...document.querySelectorAll('a[href]')].map((a) => ({ text: a.innerText.trim(), href: a.href }));
      const headings = [...document.querySelectorAll('h1,h2,h3,h4')].map((h) => h.innerText.trim());
      const inputs = [...document.querySelectorAll('input,select,textarea')].map((i) => ({
        name: i.name || i.id || i.placeholder || '', type: i.type, value: i.value,
      }));
      return { title: document.title, url: location.href, headings, text: document.body.innerText, tables, inputs, links };
    });
  }

  // Duyệt phân trang bằng nút "next" nếu có
  async function paginate(p, snapshots) {
    const nextSel = [
      'button[aria-label*="next" i]:not([disabled])',
      'a[aria-label*="next" i]:not([aria-disabled="true"])',
      'li.next:not(.disabled) a',
      '.ant-pagination-next:not(.ant-pagination-disabled)',
      'button:has-text("Next"):not([disabled])',
      'button:has-text("Tiếp"):not([disabled])',
    ].join(',');
    for (let i = 0; i < 100; i++) {
      const next = p.locator(nextSel).first();
      if (!(await next.count()) || !(await next.isVisible())) break;
      const before = await p.evaluate(() => document.body.innerText);
      await next.click();
      await p.waitForLoadState('networkidle').catch(() => {});
      await p.waitForTimeout(500);
      const after = await p.evaluate(() => document.body.innerText);
      if (before === after) break;
      snapshots.push(await extract(p));
    }
  }

  const queue = [page.url()];
  const visited = new Set();
  const index = [];

  while (queue.length && visited.size < MAX_PAGES) {
    const url = queue.shift().split('#')[0];
    if (visited.has(url)) continue;
    visited.add(url);
    console.log(`[${visited.size}] ${url}`);

    try {
      await page.goto(url, { waitUntil: 'domcontentloaded' }); // luôn tải lại để bắt đủ API
      await page.waitForLoadState('networkidle').catch(() => {});
      await autoScroll(page);

      const snapshots = [await extract(page)];
      await paginate(page, snapshots);

      const name = slug(url);
      fs.writeFileSync(path.join(PAGES_DIR, name + '.html'), await page.content());
      fs.writeFileSync(path.join(PAGES_DIR, name + '.json'), JSON.stringify(snapshots, null, 2));
      await page.screenshot({ path: path.join(PAGES_DIR, name + '.png'), fullPage: true }).catch(() => {});
      index.push({ url, file: name, snapshots: snapshots.length });

      // Thêm link cùng domain thuộc /appraisal vào hàng đợi
      for (const s of snapshots) {
        for (const l of s.links) {
          try {
            const u = new URL(l.href);
            if (u.origin === ORIGIN && u.pathname.startsWith('/appraisal')) {
              const clean = (u.origin + u.pathname + u.search);
              if (!visited.has(clean) && !queue.includes(clean)) queue.push(clean);
            }
          } catch { /* href không hợp lệ */ }
        }
      }
    } catch (e) {
      console.warn('  Lỗi khi crawl:', e.message);
      index.push({ url, error: e.message });
    }
  }

  fs.writeFileSync(path.join(OUT_DIR, 'index.json'), JSON.stringify(index, null, 2));
  console.log(`\nXong. ${visited.size} trang, ${apiCount} API response JSON. Kết quả ở: ${OUT_DIR}`);
  await context.close();
})();
