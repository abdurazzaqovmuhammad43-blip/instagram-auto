// Token muddatini 60 kunga uzaytirish: node scripts/refresh-token.js
// Yangi token .env ga yoziladi (bulutda esa muhit o'zgaruvchisini qo'lda yangilash kerak).
import fs from 'node:fs';
import { loadEnv, need } from './lib.js';
loadEnv();
const u = new URL('https://graph.instagram.com/refresh_access_token');
u.searchParams.set('grant_type', 'ig_refresh_token');
u.searchParams.set('access_token', need('IG_ACCESS_TOKEN'));
const j = await (await fetch(u)).json();
if (!j.access_token) { console.error('Yangilanmadi:', j.error?.message || j); process.exit(1); }
if (process.env.TOKEN_OUT) {
  // GitHub robot uchun: yangi token faylga yoziladi, keyin secret'ga saqlanadi. Logga chiqmaydi.
  console.log(`::add-mask::${j.access_token}`);
  fs.writeFileSync(process.env.TOKEN_OUT, j.access_token);
  console.log('Token yangilandi. Amal qiladi (kun):', Math.round(j.expires_in / 86400));
} else if (fs.existsSync('.env')) {
  const env = fs.readFileSync('.env', 'utf8').replace(/^IG_ACCESS_TOKEN=.*$/m, `IG_ACCESS_TOKEN=${j.access_token}`);
  fs.writeFileSync('.env', env);
  console.log('Token yangilandi va .env ga yozildi. Amal qiladi (kun):', Math.round(j.expires_in / 86400));
} else {
  console.log('Token yangilandi. Amal qiladi (kun):', Math.round(j.expires_in / 86400), '— uni muhit o\'zgaruvchisiga qo\'ying.');
}
