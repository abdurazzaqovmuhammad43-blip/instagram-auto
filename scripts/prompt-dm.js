// "PROMPT" deb izoh yozganlarga DM (private reply) yuborish: node scripts/prompt-dm.js
// Qoida: izohdan keyin 7 kun ichida, har izohga faqat bitta xabar.
// Kerak: PROMPT_LINK (Google Doc havolasi), ruxsat instagram_business_manage_comments + manage_messages.
import fs from 'node:fs';
import { loadEnv, api, graph, need } from './lib.js';
loadEnv();
const ig = need('IG_USER_ID');
const link = need('PROMPT_LINK');
const KEY = (process.env.PROMPT_KEYWORD || 'PROMPT').toLowerCase();
const DB = 'data/replied.json';
const done = new Set(fs.existsSync(DB) ? JSON.parse(fs.readFileSync(DB, 'utf8')) : []);
const weekAgo = Date.now() - 7 * 864e5;

const media = await api('GET', `${graph()}/${ig}/media`, { fields: 'id,timestamp', limit: '15' });
let sent = 0;
for (const m of media.data || []) {
  const c = await api('GET', `${graph()}/${m.id}/comments`, { fields: 'id,text,timestamp,from', limit: '50' });
  for (const cm of c.data || []) {
    if (done.has(cm.id) || Date.parse(cm.timestamp) < weekAgo) continue;
    if (!(cm.text || '').toLowerCase().includes(KEY)) continue;
    if (String(cm.from?.id) === String(ig)) continue;
    try {
      await api('POST', `${graph()}/${ig}/messages`, {
        recipient: JSON.stringify({ comment_id: cm.id }),
        message: JSON.stringify({ text: `Salom! Mana va'da qilingan promptlar to'plami: ${link}\n\nFoydali bo'lsa, postni saqlab qo'ying 🙌` }),
      });
      sent++;
    } catch (e) { console.warn('Yuborilmadi', cm.id, e.message); }
    done.add(cm.id); // muvaffaqiyatsiz bo'lsa ham qayta urinmaymiz (bitta xabar qoidasi)
  }
}
fs.writeFileSync(DB, JSON.stringify([...done]));
console.log(`PROMPT DM yuborildi: ${sent}`);
