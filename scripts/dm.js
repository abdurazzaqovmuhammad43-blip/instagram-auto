// DM'lar: node scripts/dm.js list          -> javob kutayotgan suhbatlar
//         node scripts/dm.js reply <id> "matn" -> javob yuborish (24 soatlik oyna ichida)
import { loadEnv, api, graph, need } from './lib.js';
loadEnv();
const ig = need('IG_USER_ID');
const [cmd, to, ...rest] = process.argv.slice(2);
if (cmd === 'list') {
  const c = await api('GET', `${graph()}/${ig}/conversations`, { platform: 'instagram', fields: 'id,updated_time,messages.limit(3){id,message,from,created_time}' });
  const pending = [];
  for (const conv of c.data || []) {
    const last = conv.messages?.data?.[0];
    if (last && String(last.from?.id) !== String(ig)) pending.push({ from_id: last.from?.id, from: last.from?.username, text: last.message, at: last.created_time });
  }
  console.log(JSON.stringify(pending, null, 2));
} else if (cmd === 'reply' && to && rest.length) {
  const r = await api('POST', `${graph()}/${ig}/messages`, { recipient: JSON.stringify({ id: to }), message: JSON.stringify({ text: rest.join(' ') }) });
  console.log('Yuborildi:', r.message_id);
} else {
  console.log('Ishlatish: node scripts/dm.js list | node scripts/dm.js reply <id> "matn"');
}
