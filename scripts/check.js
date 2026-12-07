// Token va akkauntni tekshirish: node scripts/check.js
import { loadEnv, api, graph, need } from './lib.js';
loadEnv();
const me = await api('GET', `${graph()}/me`, { fields: 'user_id,username,account_type' });
console.log('Akkaunt:', me.username, '| turi:', me.account_type, '| IG_USER_ID:', me.user_id);
if (process.env.IG_USER_ID && process.env.IG_USER_ID !== String(me.user_id)) console.warn('DIQQAT: .env dagi IG_USER_ID boshqacha.');
const lim = await api('GET', `${graph()}/${need('IG_USER_ID')}/content_publishing_limit`, { fields: 'quota_usage,config' });
console.log('24 soatlik limit:', JSON.stringify(lim.data?.[0] ?? lim));
