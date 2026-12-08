# instagram-auto

Instagram karusel avtomatikasi. Claude har hafta 7 ta post yozadi, bepul GitHub robotlari (GitHub Actions) esa har kuni 19:00 da postni chizib chiqaradi, "PROMPT" izohiga DM yuboradi va natijalarni yig'adi. Kompyuter yoqiq turishi shart emas.

## Sozlash (bir marta)
1. Settings → Secrets and variables → Actions → New repository secret:
   - `IG_ACCESS_TOKEN` — Instagram API token'i
   - `IG_USER_ID` — Instagram akkaunt ID'si
   - `GH_PAT` — token'ni avtomatik yangilash uchun (fine-grained, faqat shu repo, Secrets: Read and write)
2. Actions bo'limida robotlar yoqilganini tekshiring.

Robotlar: `.github/workflows/` (publish, prompt-dm, metrics, refresh-token).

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
