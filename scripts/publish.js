// Ishlatish: node scripts/publish.js posts/<papka> [--dry-run]
// Oldin: render.js bilan rasmlar chizilgan va GitHub Pages'ga push qilingan bo'lishi kerak.
import fs from 'node:fs';
import path from 'node:path';
import { loadEnv, api, graph, need, sleep } from './lib.js';
loadEnv();

const dir = process.argv[2];
const dry = process.argv.includes('--dry-run');
if (!dir) { console.error('Papka bering: node scripts/publish.js posts/namuna'); process.exit(1); }
const post = JSON.parse(fs.readFileSync(path.join(dir, 'post.json'), 'utf8'));
const files = fs.readdirSync(path.join(dir, 'out')).filter((f) => f.endsWith('.jpg')).sort();
if (files.length < 2 || files.length > 20) throw new Error(`Slaydlar soni ${files.length}: 2–20 bo'lishi kerak.`);

const base = need('PUBLIC_BASE_URL').replace(/\/?$/, '/');
const rel = dir.replace(/\\/g, '/').replace(/^\.\//, '');
const urls = files.map((f) => `${base}${rel}/out/${f}`);

// 1) Har bir URL ochiq va JPEG ekanini tekshiramiz
for (const u of urls) {
  const r = await fetch(u, { method: 'HEAD' });
  const ct = r.headers.get('content-type') || '';
  if (!r.ok || !ct.includes('jpeg')) throw new Error(`Rasm ochilmadi yoki JPEG emas: ${u} (${r.status}, ${ct}). GitHub Pages'ga push qilinganini tekshiring.`);
}
console.log(`${urls.length} ta rasm ochiq URL'da tayyor.`);
if (dry) { console.log('--dry-run: chiqarilmadi.'); process.exit(0); }

const ig = need('IG_USER_ID');
// 2) Har bir slayd uchun konteyner
const children = [];
for (const u of urls) {
  const c = await api('POST', `${graph()}/${ig}/media`, { image_url: u, is_carousel_item: 'true' });
  children.push(c.id);
}
// 3) Karusel konteyneri
const car = await api('POST', `${graph()}/${ig}/media`, { media_type: 'CAROUSEL', children: children.join(','), caption: post.caption || '' });
// 4) Tayyor bo'lishini kutamiz (daqiqasiga 1 marta, ko'pi bilan 5 daqiqa)
for (let i = 0; i < 6; i++) {
  const s = await api('GET', `${graph()}/${car.id}`, { fields: 'status_code' });
  if (s.status_code === 'FINISHED') break;
  if (s.status_code === 'ERROR' || s.status_code === 'EXPIRED') throw new Error(`Konteyner holati: ${s.status_code}`);
  await sleep(i === 0 ? 5000 : 60000);
}
// 5) Chiqarish
const pub = await api('POST', `${graph()}/${ig}/media_publish`, { creation_id: car.id });
const info = await api('GET', `${graph()}/${pub.id}`, { fields: 'permalink,timestamp' });
const result = { media_id: pub.id, permalink: info.permalink, published_at: info.timestamp, slides: urls.length };
fs.writeFileSync(path.join(dir, 'result.json'), JSON.stringify(result, null, 2));
console.log('Chiqarildi:', info.permalink);
