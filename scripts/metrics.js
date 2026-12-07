// So'nggi postlar ko'rsatkichlari: node scripts/metrics.js [soni=10]
// Natija metrics.json ga yoziladi. Ma'lumot 48 soatgacha kechikishi mumkin.
import fs from 'node:fs';
import { loadEnv, api, graph, need } from './lib.js';
loadEnv();
const limit = Number(process.argv[2] || 10);
const METRICS = ['views', 'reach', 'saved', 'shares', 'likes', 'comments', 'total_interactions', 'follows'];
const list = await api('GET', `${graph()}/${need('IG_USER_ID')}/media`, { fields: 'id,caption,media_type,permalink,timestamp', limit: String(limit) });
const rows = [];
for (const m of list.data || []) {
  const row = { id: m.id, date: m.timestamp, type: m.media_type, permalink: m.permalink, caption: (m.caption || '').split('\n')[0].slice(0, 80) };
  for (const metric of METRICS) {
    try {
      const r = await api('GET', `${graph()}/${m.id}/insights`, { metric });
      row[metric] = r.data?.[0]?.values?.[0]?.value ?? r.data?.[0]?.total_value?.value ?? null;
    } catch { row[metric] = null; } // bu post turi uchun metrika yo'q
  }
  rows.push(row);
}
fs.writeFileSync('metrics.json', JSON.stringify(rows, null, 2));
console.table(rows.map(({ permalink, caption, ...r }) => r));
