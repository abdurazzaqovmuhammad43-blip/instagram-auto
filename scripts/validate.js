// Barcha post.json fayllarini tekshiradi: node scripts/validate.js
// Claude yangi postlar yozgandan keyin ishga tushiradi; xato bo'lsa, kod 1 bilan chiqadi.
import fs from 'node:fs';
import path from 'node:path';

let bad = 0;
const dates = new Map();
for (const d of fs.readdirSync('posts')) {
  const f = path.join('posts', d, 'post.json');
  if (!fs.existsSync(f)) continue;
  const err = (m) => { console.error(`${f}: ${m}`); bad++; };
  let p;
  try { p = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { err('JSON xato: ' + e.message); continue; }
  if (!Array.isArray(p.slides) || p.slides.length < 2 || p.slides.length > 20) err('slaydlar 2–20 ta bo\'lishi kerak');
  for (const [i, s] of (p.slides || []).entries()) {
    if (!s.title) err(`${i + 1}-slaydda title yo'q`);
    if ((s.title || '').length > 70) err(`${i + 1}-slayd sarlavhasi 70 belgidan uzun`);
    if ((s.text || '').length > 260) err(`${i + 1}-slayd matni 260 belgidan uzun`);
  }
  if (!p.caption) err('caption yo\'q');
  if ((p.caption || '').length > 2200) err('caption 2200 belgidan uzun');
  if (((p.caption || '').match(/#/g) || []).length > 30) err('hashtag 30 tadan ko\'p');
  if (p.date) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(p.date)) err('date YYYY-MM-DD bo\'lishi kerak');
    if (dates.has(p.date)) err(`${p.date} sanasida ikkinchi post (${dates.get(p.date)})`);
    dates.set(p.date, d);
  }
}
if (bad) { console.error(`Xatolar: ${bad}`); process.exit(1); }
console.log('Hammasi joyida.');
