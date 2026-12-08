// Bugun chiqishi kerak bo'lgan postni topadi: node scripts/next-post.js
// Shart: post.json'da "date" = bugungi sana (Toshkent vaqti), "approved" false emas, result.json hali yo'q.
// Bugungi post bo'lmasa, sanasi o'tib ketgan, lekin chiqmagan eng eski postni oladi (navbat to'xtab qolmasin).
// Topilgan papkani chiqaradi, topilmasa hech narsa chiqarmaydi.
import fs from 'node:fs';
import path from 'node:path';

const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tashkent' }).format(new Date());
const dirs = fs.readdirSync('posts').map((d) => path.join('posts', d)).filter((d) => fs.existsSync(path.join(d, 'post.json')));

const ready = [];
for (const d of dirs) {
  let post;
  try { post = JSON.parse(fs.readFileSync(path.join(d, 'post.json'), 'utf8')); } catch { continue; }
  if (!post.date || post.approved === false) continue;
  if (fs.existsSync(path.join(d, 'result.json'))) continue;
  if (post.date > today) continue;
  ready.push({ d, date: post.date });
}
ready.sort((a, b) => (a.date === today ? -1 : b.date === today ? 1 : a.date.localeCompare(b.date)));
if (ready.length) console.log(ready[0].d.replace(/\\/g, '/'));
