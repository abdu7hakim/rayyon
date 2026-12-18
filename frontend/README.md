# Rayyon frontend

React va Vite asosidagi mijoz menyusi. Menyu Supabase'dagi `foods` jadvalidan
faqat mavjud taomlarni o'qiydi; rasmlar `image_url` orqali ko'rsatiladi.

## Ishga tushirish

```bash
npm install
```

`.env.example` faylidan `.env` nusxa oling va `VITE_SUPABASE_URL` hamda
`VITE_SUPABASE_ANON_KEY` qiymatlarini kiriting. So'ng:

```bash
npm run dev
```

`.env` Git'ga kiritilmaydi. Brauzerga uzatiladigan anon key ommaviy kalitdir;
`service_role` kalitini frontendga qo'ymang.

## Supabase ruxsati

Mijoz menyusi anon rolidan `foods` jadvalidagi `is_available = true` qatorlarni
o'qiydi. Supabase SQL Editor'da `../supabase/foods_public_read.sql` skriptini
bir marta bajaring. Skript anon roliga faqat `SELECT` beradi va RLS siyosatini
mavjud taomlar bilan cheklaydi.

`image_url` ustunida `food-images` public bucket'dagi rasmning public URL'i
saqlanishi kerak. Frontend hozircha rasm yuklamaydi.
