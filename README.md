# The Icon Skin Clinic Udonthani — Landing Page

Landing page คลินิกความงาม พัฒนาจากดีไซน์ Figma ด้วย **Next.js 16 (App Router) +
TypeScript + Tailwind CSS v4** เน้น performance และ SEO

## เริ่มใช้งาน

```bash
npm install
npm run dev
# เปิด http://localhost:3000
```

Build โปรดักชัน + รันจริง:

```bash
npm run build
npm start
```

## โครงสร้าง

```
src/
├─ app/
│  ├─ layout.tsx      # metadata, Open Graph, JSON-LD (SEO ทั้งหมด)
│  ├─ page.tsx        # ประกอบทุก section
│  ├─ globals.css     # design tokens (สี/ฟอนต์) + ฟอนต์ self-hosted
│  ├─ sitemap.ts      # /sitemap.xml
│  ├─ robots.ts       # /robots.txt
│  └─ manifest.ts     # web app manifest
├─ components/        # Header, Hero, SkinProgram, Promotions, BeautyTips, Reviews, Contact, Footer
└─ lib/
   ├─ site.ts         # ข้อมูลคลินิก + ค่า SEO  ← แก้ตรงนี้
   ├─ content.ts      # ข้อความทุกส่วน          ← แก้ตรงนี้
   └─ images.ts       # สวิตช์เปิดรูปจริง
```

## จุดที่ต้องแก้ก่อนขึ้นจริง

1. **โดเมน** — `src/lib/site.ts` → `url` (ใช้ทำ canonical, OG, sitemap)
2. **รูปภาพ** — ดู `ASSETS.md` (วางไฟล์ + เปิด `ASSETS_AVAILABLE = true`)
3. **โซเชียล/ลิงก์จริง** — `src/lib/site.ts` → `social`
4. **รูปแชร์ลิงก์** — วาง `public/og.png` (1200×630)

## ประสิทธิภาพ & SEO ที่ทำไว้ให้

- ฟอนต์ Poppins + Prompt (ไทย) แบบ self-hosted → ไม่มี request ไป Google, `font-display: swap`
- Semantic HTML (`header/main/section/article`), heading ลำดับถูกต้อง, `aria-label` ครบ
- Metadata + Open Graph + Twitter Card + JSON-LD (`MedicalBusiness`/`BeautySalon`)
- `sitemap.xml`, `robots.txt`, web manifest, `lang="th"`, theme-color
- รูปผ่าน `next/image` (ปรับขนาด, WebP/AVIF, lazy-load), แผนที่ iframe แบบ `loading="lazy"`
- JS ฝั่ง client เฉพาะที่จำเป็น (เมนูมือถือ, สไลด์ hero, คารูเซล) — ที่เหลือเป็น Server Component
- รองรับ `prefers-reduced-motion`

## Deploy บน Vercel

1. push โค้ดขึ้น GitHub
2. ไป [vercel.com/new](https://vercel.com/new) → Import repo นี้
3. Vercel ตรวจเจอ Next.js อัตโนมัติ กด **Deploy** ได้เลย (ไม่ต้องตั้งค่าเพิ่ม)
4. หลัง deploy: เอาโดเมนจริงไปใส่ `src/lib/site.ts` → `url` แล้ว push อีกครั้ง

> ทางเลือก CLI: `npm i -g vercel && vercel` แล้วทำตามขั้นตอนบนหน้าจอ
