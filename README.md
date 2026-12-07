# instagram-auto

Instagram karusel avtomatikasi: Claude Code karusel yasaydi, Instagram API orqali chiqaradi, DM'larga javob beradi va natijalarni yig'adi. ManyChat (bepul) "PROMPT" izohiga DM yuboradi.

## Tuzilma
| Fayl | Vazifasi |
| --- | --- |
| `templates/slide.html` | Slayd dizayni (1080×1350) |
| `posts/<papka>/post.json` | Bitta post: mavzu, caption, slaydlar matni |
| `scripts/render.js` | Slaydlarni JPEG qilib chizadi |
| `scripts/publish.js` | Instagram'ga karusel qilib chiqaradi |
| `scripts/dm.js` | DM'larni o'qiydi va javob yuboradi |
| `scripts/prompt-dm.js` | "PROMPT" izohiga Google Doc havolasini DM'da yuboradi |
| `scripts/metrics.js` | Postlar ko'rsatkichlarini yig'adi |
| `scripts/refresh-token.js` | Token muddatini 60 kunga uzaytiradi |
| `scripts/check.js` | Token va limitni tekshiradi |
| `CLAUDE.md` | Claude har ishga tushganda bajaradigan tartib |

## Sozlash
1. `npm install` va `npx playwright install chromium`
2. `.env.example` ni `.env` ga nusxalab to'ldiring (token chatga yozilmaydi).
3. GitHub'da Settings → Pages → Branch: `main`, papka `/ (root)`.
4. Sinov: `node scripts/render.js posts/namuna` va `node scripts/check.js`.
