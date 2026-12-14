// Dùng chung cho các script crawl: mở trình duyệt headed với profile lưu cố định (.auth/profile).
// Lần đầu: tự đăng nhập tay trong cửa sổ vừa mở, script tự nhận biết khi xong (không cần nhấn Enter).
// Các lần sau: profile còn session nên vào thẳng, không cần thao tác.
const { chromium } = require('playwright');
const path = require('path');

const PROFILE_DIR = path.join(__dirname, '.auth', 'profile');
const LOGGED_IN_MARKER = 'My Appraisal'; // chữ trên thanh menu, chỉ hiện khi đã đăng nhập

async function openSession(url, { loginTimeoutMs = 10 * 60 * 1000 } = {}) {
  const context = await chromium.launchPersistentContext(PROFILE_DIR, {
    headless: false,
    viewport: { width: 1400, height: 900 },
  });
  const page = context.pages()[0] || (await context.newPage());
  await page.goto(url);

  const marker = page.getByText(LOGGED_IN_MARKER, { exact: true }).first();
  if (await marker.waitFor({ timeout: 10000 }).then(() => true, () => false)) {
    console.log('Đã đăng nhập sẵn (dùng lại session đã lưu).');
  } else {
    console.log('>>> Chưa đăng nhập. Hãy đăng nhập thủ công trong cửa sổ trình duyệt, script sẽ tự tiếp tục...');
    await marker.waitFor({ timeout: loginTimeoutMs });
    console.log('Đăng nhập thành công, session được lưu cho các lần chạy sau.');
  }
  await page.waitForLoadState('networkidle').catch(() => {});
  return { context, page };
}

module.exports = { openSession, PROFILE_DIR };
