/**
 * All page copy lives here so it is easy to edit without touching layout code.
 *
 * NOTE ON PLACEHOLDER COPY:
 * The Figma design used "Lorem ipsum" for several program/promo/tip cards.
 * Those have been replaced with sensible Thai starter copy (marked below).
 * Adjust freely — the layout adapts to whatever text you provide.
 */

export const nav = [
  { label: "Home", href: "#home" },
  { label: "Beauty Program", href: "#program" },
  { label: "Promotion", href: "#promotions" },
  { label: "Beauty Tips", href: "#beauty-tips" },
  { label: "Reviews", href: "#reviews" },
] as const;

// Real clinic banner (shown at the very top of the page)
export const banner = {
  image: "/images/banner/main-banner.png",
  width: 1942,
  height: 809,
} as const;

export const hero = {
  slides: [
    {
      eyebrow: "MICRO-FOCUS",
      title: "ULTRA SMASS LIFTING",
      subtitle: "ยกกระชับผิวหน้า โดยไม่ต้องผ่าตัด",
      description:
        "เทคโนโลยียกกระชับระดับ SMAS ลดเหนียง กรอบหน้าชัด ดูอ่อนเยาว์อย่างเป็นธรรมชาติ",
      cta: { label: "ปรึกษาฟรี", href: "#contact" },
      image: "/images/hero/slide-1.jpg",
    },
    {
      eyebrow: "SIGNATURE",
      title: "GLASS SKIN LASER",
      subtitle: "ผิวใส กระจ่างใส ไร้รอยสิว",
      description:
        "เลเซอร์ดูแลปัญหาสิว รอยแดง รูขุมขนกว้าง คืนผิวเนียนใสสุขภาพดี",
      cta: { label: "ดูโปรโมชั่น", href: "#promotions" },
      image: "/images/hero/slide-2.jpg",
    },
  ],
} as const;

export const skinProgram = {
  heading: "SKIN PROGRAM",
  href: "https://www.theiconskin.com/categorycontent",
  cards: [
    {
      title: "ดูแลปัญหาบนใบหน้า",
      description:
        "สยบทุกปัญหาผิว สิว ริ้วรอย ร่องลึก ดูแลปัญหา ฝ้า กระ จุดด่างดำ",
      cta: "อ่านเพิ่มเติม",
      href: "#contact",
      image: "/images/program/face-care.jpg",
    },
    {
      // was "Lorem ipsum" in the design
      title: "ปรับรูปหน้าเรียว",
      description: "ยกกระชับ ลดเหนียง ปรับรูปหน้าให้เรียวได้รูป ดูอ่อนเยาว์",
      cta: "อ่านเพิ่มเติม",
      href: "#contact",
      image: "/images/program/face-shape.jpg",
    },
    {
      title: "ดูแลรูปร่าง",
      description: "สลายไขมันเฉพาะจุด กระชับสัดส่วน เห็นผลจริง ปลอดภัย",
      cta: "อ่านเพิ่มเติม",
      href: "#contact",
      image: "/images/program/body-care.jpg",
    },
    {
      title: "เลเซอร์ผิวใส",
      description: "ลดรอยสิว รูขุมขน ผิวกระจ่างใสขึ้นอย่างเป็นธรรมชาติ",
      cta: "อ่านเพิ่มเติม",
      href: "#contact",
      image: "/images/program/laser.jpg",
    },
  ],
} as const;

export const promotions = {
  heading: "Promotions",
  subheading: "โปรโมชั่นแนะนำ",
  cta: { label: "สอบถามข้อมูล", href: "#contact" },
  cards: [
    {
      title: "December Promotion",
      note: "ดีลพิเศษรับสิ้นปี",
      price: "",
      image: "/images/promotions/promo-1.jpg",
      href: "#contact",
    },
    {
      title: "MESO FAT",
      note: "สลายไขมันหน้าเรียว",
      price: "฿1,499",
      image: "/images/promotions/promo-2.jpg",
      href: "#contact",
    },
    {
      title: "ULTRA Q",
      note: "ยกกระชับผิวหน้า",
      price: "฿1,999",
      image: "/images/promotions/promo-3.jpg",
      href: "#contact",
    },
    {
      title: "Signature Set",
      note: "ครบทุกความสวยในเซ็ตเดียว",
      price: "",
      image: "/images/promotions/promo-4.jpg",
      href: "#contact",
    },
  ],
} as const;

export const beautyTips = {
  heading: "Beauty Tips",
  subheading: "บทความ เทคนิค ความรู้ การเพิ่มความสวย",
  cta: { label: "ดูเพิ่มเติม", href: "#contact" },
  cards: [
    {
      title: "ฉีดฟิลเลอร์ตรงไหนปัง ?",
      description:
        "รวมตำแหน่งฟิลเลอร์ยอดนิยม ช่วยเติมเต็ม ปรับรูปหน้าให้ได้สัดส่วนสวยรับกับใบหน้า",
      image: "/images/tips/tip-1.jpg",
      href: "#contact",
    },
    {
      title: "ดูแลผิวหลังเลเซอร์อย่างไร ?",
      description:
        "เคล็ดลับดูแลผิวหลังทำเลเซอร์ ให้ผิวฟื้นตัวไว ลดการระคายเคือง เห็นผลดีที่สุด",
      image: "/images/tips/tip-2.jpg",
      href: "#contact",
    },
    {
      title: "โบท็อกซ์ vs ฟิลเลอร์ ต่างกันอย่างไร ?",
      description:
        "เข้าใจความต่างของโบท็อกซ์และฟิลเลอร์ เลือกทรีตเมนต์ให้ตรงกับปัญหาผิวของคุณ",
      image: "/images/tips/tip-3.jpg",
      href: "#contact",
    },
    {
      title: "เตรียมผิวก่อนทำทรีตเมนต์",
      description:
        "สิ่งที่ควรรู้และเตรียมตัวก่อนเข้ารับบริการ เพื่อผลลัพธ์ที่ปลอดภัยและสวยยั่งยืน",
      image: "/images/tips/tip-4.jpg",
      href: "#contact",
    },
  ],
} as const;

export const reviews = {
  heading: "Reviews",
  subheading: "รวมการรีวิวลูกค้า",
  // 8 before/after slots. Drop real images at public/images/reviews/review-1.jpg ... review-8.jpg
  items: Array.from({ length: 8 }, (_, i) => ({
    image: `/images/reviews/review-${i + 1}.jpg`,
    alt: `รีวิวผลลัพธ์ลูกค้า The Icon Clinic #${i + 1} (ก่อน–หลัง)`,
  })),
} as const;

export const contact = {
  heading: "ครบทุกความสวย ที่เดียวจบ",
  name: "The Icon Clinic Udonthani กำจัดขน รักษาสิว ฝ้า กระ ปรับรูปหน้า ได้ที่ เซ็นทรัลอุดรธานี",
  ctaHeading: "สอบถามรายละเอียดเพิ่มเติม",
} as const;

export const footer = {
  copyright: "© Copyright 2024 All rights reserved. BY THE ICON CLINIC",
} as const;
