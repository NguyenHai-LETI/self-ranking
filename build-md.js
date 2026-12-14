// Chạy: node build-md.js 5708
// Ghép snapshots.json (bảng trên giao diện) + API answer (note/Evidence) thành markdown, theo format appraisal-5930.md
const fs = require('fs');
const path = require('path');

const ID = process.argv[2] || '5708';
const DIR = path.join(__dirname, 'output', `old-${ID}`);
const snaps = JSON.parse(fs.readFileSync(path.join(DIR, 'snapshots.json'), 'utf8'));
const apiFile = (prefix) => {
  const f = fs.readdirSync(path.join(DIR, 'api')).find((x) => x.includes(prefix));
  return JSON.parse(fs.readFileSync(path.join(DIR, 'api', f), 'utf8')).data;
};

const answers = apiFile('appraisals_' + ID + '_answer'); // [{type, contents:[{itemId, answerSelectionId, note}]}]
const types = apiFile('answer_types_user_period');
const selName = {};
for (const t of types) for (const s of t.answerSelections) selName[s.id] = s.description || s.name;
const byType = Object.fromEntries(answers.map((a) => [a.type, a.contents]));
const SELF = byType.SELF || [], ASSESS = byType.AU_INT_REVIEW || [];

const find = (label) => snaps.find((s) => s.label === label);
const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ').trim();
const mdTable = (rows) => {
  if (!rows.length) return '';
  const w = Math.max(...rows.map((r) => r.length));
  const pad = (r) => [...r, ...Array(w - r.length).fill('')].map(esc);
  const [h, ...b] = rows.map(pad);
  return ['| ' + h.join(' | ') + ' |', '| ' + h.map(() => '---').join(' | ') + ' |', ...b.map((r) => '| ' + r.join(' | ') + ' |')].join('\n');
};

const TASK = ['1. Proposal', '2. Specification', '3. Design', '4. Code', '5. Test', '6. Technical issue', '7. Setup Environment', '8. Other Tasks'];
const SKILL = ['1. Methodology', '2. Technology', '3. Soft Skill', '4. Cetification', '5. Year of Experiences'];

// Chuẩn hoá các hàng bảng (rowspan làm thiếu ô đầu) -> {group, sub, item, mem, assess}
let idx = 0; const problems = [];
function section(label) {
  const rows = find(label).tables[0].slice(1);
  let lastGroup = '', lastSub = '';
  const out = [['Group', 'Sub-Group', 'Item', "Member's Answer", "Member's Evidence", "Assessor's Answer", "Assessor's Evidence"]];
  for (const r of rows) {
    const tail = r.slice(-4), lead = r.slice(0, -4);
    let group = lastGroup, sub = lastSub, item;
    if (lead.length >= 3) { [group, sub, item] = lead; lastGroup = group; lastSub = sub; }
    else if (lead.length === 2) { [sub, item] = lead; lastSub = sub; }
    else item = lead[0];
    const s = SELF[idx], a = ASSESS[idx]; idx++;
    const memLabel = tail[0], assLabel = tail[2];
    if (s && selName[s.answerSelectionId] && !memLabel.includes(selName[s.answerSelectionId].replace(/^\d+\.\s*/, '')) && selName[s.answerSelectionId] !== memLabel)
      problems.push(`${label} #${idx}: UI="${memLabel}" API="${selName[s.answerSelectionId]}"`);
    out.push([group, sub, item, memLabel, s?.note ?? tail[1], assLabel, a?.note ?? tail[3]]);
  }
  return out;
}

const L = [];
L.push(`# Appraisal ${ID} (bản cũ - ${find('II. Project').text.match(/Year\n(\d+)/)?.[1] || ''})`, '');

// II. Project
const proj = find('II. Project');
const info = proj.text.split('Information detail')[1]?.split('Evaluation Period')[0] || '';
L.push('## II. Project', '', '#### Information detail', '', '```', info.trim(), '```', '', mdTable(proj.tables[0]), '');

L.push('# III. Task Execution', '');
for (const t of TASK) L.push(`## ${t}`, '', mdTable(section(t)), '');
L.push('# IV. Skill Proficiency', '');
for (const t of SKILL) L.push(`## ${t}`, '', mdTable(section(t)), '');

L.push('## V. Summary', '');
find('V. Summary').tables.forEach((t) => L.push(mdTable(t.filter((r) => r.some(Boolean))), ''));
L.push('## VII. Assessment History', '', mdTable(find('VII. Assessment History').tables[0]), '');
L.push('---', '', `Nguồn: <https://ranking.ntq.solutions/appraisal/${ID}> — crawl lúc ${new Date().toISOString()}`, '');

const outFile = path.join(DIR, `appraisal-${ID}.md`);
fs.writeFileSync(outFile, L.join('\n'));
console.log(`Tổng item đã ghép: ${idx} (API SELF=${SELF.length}, ASSESS=${ASSESS.length})`);
console.log(problems.length ? 'Không khớp:\n' + problems.join('\n') : 'Nhãn đáp án UI khớp API: OK');
console.log('Ghi:', outFile);
