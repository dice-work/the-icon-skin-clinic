# รูปภาพ / Assets guide

ตอนนี้เว็บมี **ภาพ luxury ที่เจนเนอเรตไว้ให้แล้ว** ทุกจุด (สไตล์ glass + liquid โทนแบรนด์)
อยู่ใน `public/images/` และเปิดใช้งานอยู่ (`ASSETS_AVAILABLE = true`) — เว็บดูสมจริงพร้อมใช้ทันที
ภาพเหล่านี้เป็น **placeholder ระดับพรีเมียม** ไว้แทนที่ด้วยรูปจริงของคลินิกเมื่อพร้อม

## วิธีใส่รูปจริงของคุณ (ง่ายมาก)

1. เอ็กซ์พอร์ตรูปจาก Figma หรือใช้รูปถ่ายจริงของคลินิก (JPG/PNG/WebP)
2. **เขียนทับไฟล์เดิม** ในโฟลเดอร์ตามตารางด้านล่าง โดยใช้ชื่อไฟล์เดิมเป๊ะ ๆ
3. เท่านั้น! รูปจะแสดงผ่าน `next/image` อัตโนมัติ (ปรับขนาด/บีบอัด AVIF-WebP/lazy-load)

> ถ้าอยากกลับไปใช้ placeholder เรียบ ๆ (ไม่มีรูป) ให้ตั้ง `ASSETS_AVAILABLE = false` ที่ `src/lib/images.ts`
> ภาพชุดพรีเมียมนี้สร้างใหม่ได้ด้วย `node scripts/genimg.mjs` (ต้องมี `playwright-core`)

## ตำแหน่งไฟล์ (slot → path)

| ส่วน | ไฟล์ที่ต้องวาง | สัดส่วนแนะนำ |
| --- | --- | --- |
| Hero สไลด์ 1 | `public/images/hero/slide-1.jpg` | 4:3 / แนวนอน |
| Hero สไลด์ 2 | `public/images/hero/slide-2.jpg` | 4:3 / แนวนอน |
| Skin Program #1 | `public/images/program/face-care.jpg` | 16:10 |
| Skin Program #2 | `public/images/program/face-shape.jpg` | 16:10 |
| Skin Program #3 | `public/images/program/body-care.jpg` | 16:10 |
| Skin Program #4 | `public/images/program/laser.jpg` | 16:10 |
| Promotion #1–4 | `public/images/promotions/promo-1.jpg` … `promo-4.jpg` | 1:1 (จตุรัส) |
| Beauty Tips #1–4 | `public/images/tips/tip-1.jpg` … `tip-4.jpg` | 16:9 |
| Reviews #1–8 | `public/images/reviews/review-1.jpg` … `review-8.jpg` | 1:1 (ก่อน–หลัง) |
| Open Graph (แชร์ลิงก์) | `public/og.png` | 1200×630 |
| โลโก้ (ถ้ามีไฟล์จริง) | `public/images/logo.svg` | — |

> อยากเปลี่ยน path หรือชื่อไฟล์เอง แก้ได้ที่ `src/lib/content.ts` (ทุกข้อความ+รูปอยู่ไฟล์เดียว)

## ข้อความที่เป็น placeholder

ในดีไซน์บางการ์ดเป็น "Lorem ipsum" — ผมใส่ข้อความไทยตัวอย่างที่เหมาะสมแทนให้แล้ว
(การ์ด Skin Program #2–4, Promotions, Beauty Tips) แก้เนื้อหาจริงได้ที่ `src/lib/content.ts`

## ข้อมูลติดต่อ / SEO

แก้ชื่อคลินิก โดเมน เบอร์โทร เวลาเปิด พิกัดแผนที่ และโซเชียล ได้ที่ `src/lib/site.ts`
(ค่าเหล่านี้ถูกใช้ทั้งใน SEO meta, Open Graph, JSON-LD schema, แผนที่ และ footer)
