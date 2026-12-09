// Bugun chiqishi kerak bo'lgan postni topadi: node scripts/next-post.js
// Shart: post.json'da "date" = bugungi sana (Toshkent vaqti), "approved" false emas, result.json hali yo'q.
// Bugungi post bo'lmasa, sanasi o'tib ketgan, lekin chiqmagan eng eski postni oladi (navbat to'xtab qolmasin).
// Topilgan papkani chiqaradi, topilmasa hech narsa chiqarmaydi.
import fs from 'node:fs';
import path from 'node:path';

const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tashkent' }).format(new Date());
const dirs = fs.readdirSync('posts').map((d) => path.join('posts', d)).filter((d) => fs.existsSync(path.join(d, 'post.json')));

// Bugun allaqachon post chiqqan bo'lsa, ikkinchisini chiqarmaymiz (kuniga 1 post).
const tashDate = (iso) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tashkent' }).format(new Date(iso));
for (const d of dirs) {
  const r = path.join(d, 'result.json');
  if (!fs.existsSync(r)) continue;
  try {
    const res = JSON.parse(fs.readFileSync(r, 'utf8'));
    const at = res.sent_at || res.published_at;
    if (at && tashDate(at) === today) process.exit(0);
  } catch {}
}

// Faqat 18:30–23:59 (Toshkent) oralig'ida chiqaramiz. GitHub jadvali ba'zan soatlab kechikadi.
if (!process.env.FORCE_ANY_TIME) {
  const hm = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tashkent', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
  if (hm < '18:30') process.exit(0);
}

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
