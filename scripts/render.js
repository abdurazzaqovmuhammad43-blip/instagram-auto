// Ishlatish: node scripts/render.js posts/<papka>
// posts/<papka>/post.json dagi slaydlarni 1080x1350 JPEG qilib posts/<papka>/out/ ga chizadi.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const dir = process.argv[2];
if (!dir) { console.error('Papka bering: node scripts/render.js posts/namuna'); process.exit(1); }
const post = JSON.parse(fs.readFileSync(path.join(dir, 'post.json'), 'utf8'));
const tpl = fs.readFileSync(path.resolve('templates/slide.html'), 'utf8');
const out = path.join(dir, 'out');
fs.mkdirSync(out, { recursive: true });

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
const total = post.slides.length;
if (total < 2 || total > 20) throw new Error('Karuselda 2 tadan 20 tagacha slayd bo\'lishi kerak.');

for (const [i, s] of post.slides.entries()) {
  const html = tpl
    .replaceAll('{{ACCENT}}', esc(post.accent || '#2B59FF'))
    .replaceAll('{{HANDLE}}', esc(post.handle || process.env.IG_HANDLE || ''))
    .replaceAll('{{KIND}}', i === 0 ? 'cover' : i === total - 1 ? 'cta' : 'body')
    .replaceAll('{{NUM}}', `${i + 1}/${total}`)
    .replaceAll('{{TITLE}}', esc(s.title))
    .replaceAll('{{SWIPE}}', i === total - 1 ? '' : 'Suring →')
    .replaceAll('{{TEXT}}', esc(s.text).replace(/\n/g, '<br>').replace(/\bPROMPT\b/g, '<span class="kw">PROMPT</span>'));
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.body.dataset.fit === 'done', null, { timeout: 15000 }).catch(() => {});
  const file = path.join(out, `${String(i + 1).padStart(2, '0')}.jpg`);
  await page.screenshot({ path: file, type: 'jpeg', quality: 92 });
  console.log('Tayyor:', file);
}
await browser.close();
