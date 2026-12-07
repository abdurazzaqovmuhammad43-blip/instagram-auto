# Instagram karusel avtomatikasi — Claude uchun yo'riqnoma

Bu repo Instagram'ga har kuni karusel chiqaradi. Pullik qism faqat Claude obunasi.

## Har ishga tushishda (har 4 soatda) bajariladigan tartib
1. `node scripts/check.js` — token va limitni tekshir. Xato bo'lsa, to'xta va sababini yoz.
2. DM: `node scripts/dm.js list`. Har bir savolga qisqa, xushmuomala o'zbekcha javob yoz va `node scripts/dm.js reply <from_id> "<matn>"` bilan yubor. Faqat 24 soat ichida yozganlarga. Shubhali yoki shaxsiy savollarga javob berma, ro'yxatga yoz.
3. "PROMPT" izohlari: `node scripts/prompt-dm.js` (ManyChat 25 kontakt limitiga yetgandan keyin asosiy yo'l). `data/replied.json` ni commit qil.
4. Post vaqti kelgan bo'lsa (kunlik reja pastda):
   - `posts/<YYYY-MM-DD-mavzu>/post.json` yarat (namuna: `posts/namuna/post.json`). 5–8 slayd, 1-slayd ilgak, oxirgisi "izohga PROMPT deb yozing".
   - `node scripts/render.js posts/<papka>` → JPEG slaydlar.
   - Rasmlarni commit qilib `main` ga push qil (GitHub Pages ularni ochiq URL qiladi), 1–2 daqiqa kut.
   - `node scripts/publish.js posts/<papka> --dry-run` → URL'lar ochiqmi tekshir.
   - Tasdiq rejimi yoqilgan bo'lsa (`APPROVAL_REQUIRED=1`), chiqarma: holatni "Tayyor, tasdiq kutyapti" deb yoz va to'xta.
   - Aks holda `node scripts/publish.js posts/<papka>`.
5. Kuniga bir marta: `node scripts/metrics.js 10` va natijani "Instagram karusel tracker" Google Sheets jadvaliga yoz.
6. Dushanba kunlari: o'tgan hafta postlarini tahlil qil (eng ko'p saqlangan/ulashilgan mavzular) va keyingi hafta uchun 7 ta mavzu taklif qil.
7. Oyiga bir marta (har oyning 1-kuni): `node scripts/refresh-token.js`.

## Qoidalar
- Token va `.env` ni hech qachon chatga, logga yoki commit'ga chiqarma.
- Boshqalarning postiga like/obuna/izoh avtomatik qilinmaydi.
- Kunlik post soni: 1-hafta har 1–2 kunda 1 ta, 2-haftadan kuniga 1–2 ta. 24 soatda 50 tadan oshmaydi.
- Rasmlar faqat JPEG, 1080×1350.
