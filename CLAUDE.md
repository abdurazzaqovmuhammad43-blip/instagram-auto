# Instagram karusel avtomatikasi — Claude uchun yo'riqnoma

Akkaunt: @just_mukhammad (8-dekabrda @p2126907 dan ko'chirildi). Mavzu: AI, ta'lim, biznes. Auditoriya: talabalar, keyin kichik biznes egalari. Til: o'zbek (lotin).
Pullik qism faqat Claude obunasi. Qolgan hammasi bepul: GitHub robotlari (`.github/workflows/`), Make.com (Instagram'ga chiqarish, Meta developer akkauntisiz) va ManyChat (DM).
Instagram API token (`IG_ACCESS_TOKEN`) hozircha yo'q, shuning uchun `metrics.yml` va `prompt-dm.yml` o'tkazib yuboriladi; haftalik tahlilda natijalar bo'lmasa, shu bosqichni o'tkazib yubor.

## Kim nima qiladi

| Ish | Kim | Qachon |
|---|---|---|
| Post chizish (JPEG) va Make.com webhook'iga yuborish (Make Instagram'ga chiqaradi) | `publish.yml` | Har kuni 19:00 (Toshkent) |
| "PROMPT" izohiga DM | ManyChat (bepul, 25 kontaktgacha); token bo'lsa `prompt-dm.yml` | Darhol |
| Natijalarni `data/metrics/` ga yozish | `metrics.yml` | Har kuni 20:30 |
| Token yangilash | `refresh-token.yml` | Oyiga 2 marta |
| Haftalik tahlil va keyingi 7 kunlik postlar | Claude | Har yakshanba |

## Claude'ning haftalik ishi (yakshanba)

1. `data/metrics/latest.json` ni o'qi. Eng ko'p saqlangan va ulashilgan postlar mavzusini aniqla. Ma'lumot bo'lmasa, shu bosqichni o'tkazib yubor.
2. Keyingi dushanbadan yakshanbagacha 7 ta post yoz: har kunga bitta `posts/<YYYY-MM-DD>-<qisqa-mavzu>/post.json`.
   - Maydonlar: `date` (YYYY-MM-DD), `topic`, `caption`, `slides` (`title`, `text`). `handle` bo'sh qoladi.
   - 5–8 slayd. 1-slayd: kuchli ilgak. Oxirgi slayd: "30 ta tayyor prompt bepul" va "Izohga PROMPT deb yozing".
   - Sarlavha 70 belgidan, slayd matni 260 belgidan oshmasin.
   - Caption: 1-qator ilgak, qisqa foyda, "izohga PROMPT deb yozing", 5–8 hashtag.
   - Mavzular aralash: 4 tasi talabalar uchun (o'qish, imtihon, karyera, AI vositalari), 3 tasi kichik biznes uchun (marketing, sotuv, vaqt tejash).
   - O'ylab topilgan statistika, foiz yoki "tadqiqot ko'rsatdiki" yozilmaydi.
3. `node scripts/validate.js` — xato bo'lsa tuzat.
4. Commit qilib `main` ga push qil. Slaydlarni chizish shart emas, robot o'zi chizadi.
5. Qisqa xulosa yoz: o'tgan hafta nima yaxshi ketdi, keyingi hafta mavzulari.

## Qoidalar
- Token va `.env` ni hech qachon chatga, logga yoki commit'ga chiqarma. Token faqat GitHub secret'da.
- Boshqalarning postiga like, obuna yoki izoh avtomatik qilinmaydi.
- Kuniga 1 post. 24 soatda 50 tadan oshmaydi.
- Rasmlar faqat JPEG, 1080×1350 (`render.js` o'zi shunday chizadi).
- Postni o'chirish yoki to'xtatish: o'sha `post.json` ga `"approved": false` qo'shiladi.
