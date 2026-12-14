// Ghép output/slides/slides.json (chữ trích từ DOM) + phần đọc từ ảnh slide thành ranking-definition.md
const fs = require('fs'); const path = require('path');
const slides = JSON.parse(fs.readFileSync(path.join(__dirname, 'output', 'slides', 'slides.json'), 'utf8'));
const noise = /^(Slide \d+ of|Shift\+|Ctrl\+|Top 10 Vietnam|Shape, arrow|[SLDA]$|Esc$|\d+$)/;

// Nội dung của các slide chỉ có ảnh/sơ đồ: đọc từ ảnh chụp slide
const FROM_IMAGE = {
  17: `**Bảng Detail Rank mới (Developer)**

| Detail Rank mới | Level rank mới | Job Title mới | Hiển thị trên tool |
|---|---|---|---|
| 1.1 | SE01 | Software Engineer 01 | SE01 (1.1) |
| 1.2 | SE01 | Software Engineer 01 | SE01 (1.2) |
| 2.1 | SE02 | Software Engineer 02 | SE02 (2.1) |
| 2.2 | SE02 | Software Engineer 02 | SE02 (2.2) |
| 3.1 | SE03 | Software Engineer 03 | SE03 (3.1) |
| 3.2 | SE03 | Software Engineer 03 | SE03 (3.2) |
| 4.1 | SE04 | Software Engineer 04 | SE04 (4.1) |
| 4.2 | SE04 | Software Engineer 04 | SE04 (4.2) |
| 5.1 | SE05 | Software Engineer 05 | SE05 (5.1) |
| 5.2 | SE05 | Software Engineer 05 | SE05 (5.2) |
| 6.1 | SE06 | Software Engineer 06 | SE06 (6.1) |`,
  18: `**Công thức tính điểm:** Point = 75% * Task Execution Point + 25% * Skill Proficiency Point

**Trọng số các nhóm**

| Nhóm | Mục | Trọng số |
|---|---|---|
| 1. Task (75%) | 1.1 Proposal | 9% |
| | 1.2 Specification | 9% |
| | 1.3 Design | 28% |
| | 1.4 Code | 23% |
| | 1.5 Test | 3% |
| | 1.6 Technical Issue | 7% |
| | 1.7 Setup Environment | 12% |
| | 1.8 Other Task | 9% |
| 2. Skill (25%) | 2.1 Methodology | 28% |
| | 2.2 Technology | 37% |
| | 2.3 Personal Skill | 15% |
| | 2.4 Certification | 10% |
| | 2.5 Year of experiences | 10% |

**Bảng điểm quy đổi Job Rank (Developer) — ngưỡng điểm tối thiểu**

| Job Rank | Job Title | Point |
|---|---|---|
| SE01 (1.1) | Software Engineer 01 | >= 27 |
| SE01 (1.2) | Software Engineer 01 | >= 34 |
| SE02 (2.1) | Software Engineer 02 | >= 42 |
| SE02 (2.2) | Software Engineer 02 | >= 58 |
| SE03 (3.1) | Software Engineer 03 | >= 72 |
| SE03 (3.2) | Software Engineer 03 | >= 110 |
| SE04 (4.1) | Software Engineer 04 | >= 153 |
| SE04 (4.2) | Software Engineer 04 | >= 185 |
| SE05 (5.1) | Software Engineer 05 | >= 259 |
| SE05 (5.2) | Software Engineer 05 | >= 374 |
| SE06 (6.1) | Software Engineer 06 | >= 469 |`,
  26: `**Sơ đồ đánh giá COMTOR:** Job Assessment = 1. Job KPIs (70%) + 2. Skill Proficiency (30%)
- Job KPIs: Business Contribution 70%, Professional Contribution 30%
- Skill Proficiency: Methodology 15%, Technology 25%, Quản lý 25%, Cá nhân 35%`,
  31: `**BA Career Path** (từ thấp lên cao): Fresher BA (BA00) → BA Junior 1 (BA01-1) → BA Junior 2 (BA01-2) → BA Middle 1 (BA02-1) → BA Middle 2 (BA02-2) → BA Senior 1 (BA03-1) → BA Senior 2 (BA03-2) → nhánh quản lý: BA Leader 1 (BA04-1) → BA Leader 2 (BA04-2) → BA Manager (BA 05); nhánh chuyên gia: BA Consultant 1 (BAC04-1) → BA Consultant 2 (BAC04-2) → BA Expert (BA 05). Từ BA Senior có thể chuyển sang PO, PM (Out of Scope). Có link: Tài liệu tiêu chuẩn năng lực BA (Job Description).`,
  32: `**BA — Cấu trúc đánh giá:** Job Assessment = Job KPI (70%) + Skill Proficiency (30%)
- Job KPI: Business Contribution 70%, Professional Contribution 30%
- Skill Proficiency: Methodology 45%, Technology 5%, Domain Knowledge 10%, Personal Skills 40%`,
  33: `**BA — Business Contribution gồm:**
- Responsibility: đánh giá đã thực hiện vai trò BA trong dự án chưa
- Experience → Years of experience: đánh giá số năm kinh nghiệm làm BA
- Complexity: Requirement Complexity (độ phức tạp về requirement: Types of Functions, Requirement Phase, Elicitation Techniques, Models, Requirement Doc); Solution Consulting (đóng góp đưa ra giải pháp: UI/UX, System Solutions, Business Solutions); Domain Knowledge (kinh nghiệm trong một domain nhất định, dựa trên số năm và số dự án); Management Complexity (độ phức tạp hoạt động quản lý: Team size, BA Process, Deliverables, Timeline)`,
  34: `**BA — Professional Contribution gồm:**
- High Specialty: đánh giá kinh nghiệm về chuyên môn
- Certificate: đánh giá yêu cầu về chứng chỉ quốc tế
- Training & Mentoring: Project Mentoring (đóng góp mentoring cho BA level thấp hơn), Skills Training (đóng góp Training cho BA level thấp hơn)`,
  35: `**BA — Skill Proficiency chi tiết**
- Methodology 45%: Planning & Monitoring (6,75%), Elicitation & Collaboration (9%), Requirement Management (6,75%), Requirement Analysis & Design Definition (18%), Strategy Analysis (4,5%)
- Technology 15%*: BA Tools (9%), IT Knowledge (6%)
- Domain Knowledge 10%
- Personal Skills 30%*: Foreign Language (6%), Communication & Presentation (9%), Analytical Thinking & Problem Solving (9%), Interaction Skills (6%)
(*Các % ở sơ đồ này là chia theo tổng Skill Proficiency; slide 32 ghi Technology 5%, Personal Skills 40% — hai slide ghi khác nhau.)`,
  38: `**Kế hoạch đánh giá Ranking NSD 2024 (Gantt)**
- Thống nhất tài liệu với MGR: 1/2 – 6/2
- Đào tạo: 19/2 – 21/2
- PM ranking / Developer ranking / Tester ranking / Comtor ranking: Mass 22/2 – 17/5
- BA Ranking: Xây TL 7/2 – 7/3; Pilot 13/2 – 26/3; Mass 15/4 – 17/5
- QA ranking: Xây TL 15/2 – 31/3; Pilot 1/4 – 30/4; Mass 1/5 – 31/5
- Tổng hợp kết quả: 20/5 – 31/5`,
};

const out = ['# Tài liệu định nghĩa Ranking (RANKING 2024 — Tài liệu triển khai đánh giá Ranking Mass H1 2024)', '',
  `Nguồn: Google Slides \`1RTtciE0Iy_CvQfH6mTTZAUfc04sr8QUlqOsMsOm0GLg\` (${slides.length} slide). Chữ trích trực tiếp từ nội dung slide; các slide chỉ có sơ đồ/bảng ảnh được đọc từ ảnh chụp và đánh dấu "(đọc từ ảnh)".`, ''];
for (const s of slides) {
  const seen = new Set();
  const parts = s.labels.map((l) => l.replace(/ /g, ' ').trim()).filter((l) => l && !noise.test(l) && !seen.has(l) && seen.add(l));
  const body = parts.map((p) => p.replace(/\n{3,}/g, '\n\n')).join('\n\n');
  const title = (parts.find((p) => /^[A-ZÀ-Ỹ0-9 &|\-–]{6,}$/.test(p) && p.length < 80) || '').trim();
  out.push(`## Slide ${s.n}${title ? ' — ' + title : ''}`, '');
  if (FROM_IMAGE[s.n]) out.push('(đọc từ ảnh)', '', FROM_IMAGE[s.n], '');
  if (body) out.push(body, '');
}
fs.writeFileSync(path.join(__dirname, 'ranking-definition.md'), out.join('\n'));
console.log('Ghi ranking-definition.md:', out.join('\n').length, 'ký tự,', slides.length, 'slide');
