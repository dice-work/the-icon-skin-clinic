/**
 * All page copy lives here so it is easy to edit without touching layout code.
 * English labels (treatment names, tags) are design copy — confirm with the clinic.
 */

export const nav = [
  { label: "Treatments", href: "#treatments" },
  { label: "Promotions", href: "#promotions" },
  { label: "Reviews", href: "#reviews" },
  { label: "Journal", href: "#journal" },
  { label: "Contact", href: "#visit" },
] as const;

export const hero = {
  eyebrow: "The Icon Clinic Udonthani · ปีที่ 11",
  portrait: { src: "/images/hero/portrait.webp", width: 2316, height: 2716, alt: "ผิวกระจ่างใส เป็นธรรมชาติ" },
  card: { tag: "Signature", title: "Ultra SMAS Lifting", note: "ยกกระชับผิวหน้า ไม่ต้องผ่าตัด" },
} as const;

/**
 * Top slideshow. Real banners are images at 1942x809 (about 2.4:1).
 * The two "promo" slides are placeholders until real promotion artwork arrives.
 */
export const banners = [
  { kind: "image", src: "/images/banner/main-banner.png", width: 1942, height: 809, alt: "The Icon Clinic Udonthani — ก้าวสู่ปีที่ 11 ด้วยความมุ่งมั่นที่จะดูแลคุณให้ดีที่สุดเสมอ" },
  { kind: "promo", tone: "wine", eyebrow: "Limited · December", title: "December", italic: "Promotion", note: "ดีลพิเศษรับสิ้นปี สอบถามรายละเอียดได้ที่คลินิก", cta: { label: "ดูโปรโมชัน", href: "#promotions" } },
  { kind: "promo", tone: "royal", eyebrow: "Signature treatment", title: "Ultra SMAS", italic: "Lifting", note: "ยกกระชับผิวหน้า ไม่ต้องผ่าตัด", cta: { label: "ปรึกษาฟรี", href: "#visit" } },
] as const;

export const marquee = [
  "Ultra SMAS Lifting",
  "Glass Skin Laser",
  "Meso Fat",
  "Ultra Q",
  "Face Contour",
  "Body Sculpt",
] as const;

export const treatments = {
  intro: "ดูแลทุกปัญหาผิวและรูปหน้า ด้วยเทคโนโลยีและทีมแพทย์ผู้เชี่ยวชาญ",
  items: [
    { th: "ดูแลปัญหาบนใบหน้า", en: "Face Care", desc: "สยบทุกปัญหาผิว สิว ริ้วรอย ร่องลึก ดูแลปัญหา ฝ้า กระ จุดด่างดำ" },
    { th: "ปรับรูปหน้าเรียว", en: "Face Contour", desc: "ยกกระชับ ลดเหนียง ปรับรูปหน้าให้เรียวได้รูป ดูอ่อนเยาว์" },
    { th: "ดูแลรูปร่าง", en: "Body Sculpt", desc: "สลายไขมันเฉพาะจุด กระชับสัดส่วน อย่างปลอดภัย" },
    { th: "เลเซอร์ผิวใส", en: "Laser Clarity", desc: "ลดรอยสิว รูขุมขน ผิวกระจ่างใสขึ้นอย่างเป็นธรรมชาติ" },
  ],
} as const;

export const promotions = {
  intro: "โปรโมชันแนะนำประจำเดือน สอบถามรายละเอียดและเงื่อนไขได้ที่คลินิก",
  // price "" renders as "สอบถาม"
  cards: [
    { tag: "Limited", title: "December Promotion", note: "ดีลพิเศษรับสิ้นปี", price: "" },
    { tag: "Contour", title: "Meso Fat", note: "สลายไขมันหน้าเรียว", price: "฿1,499" },
    { tag: "Lifting", title: "Ultra Q", note: "ยกกระชับผิวหน้า", price: "฿1,999" },
    { tag: "Signature", title: "Signature Set", note: "ครบทุกความสวยในเซ็ตเดียว", price: "" },
  ],
} as const;

export const reviews = {
  intro: "ลากเส้นกลางภาพเพื่อเทียบผลลัพธ์ก่อนและหลังทำทรีตเมนต์",
  // Placeholders until real, consented before/after photos and quotes are supplied.
  cases: ["ยกกระชับผิวหน้า", "เลเซอร์ผิวใส", "ปรับรูปหน้าเรียว"],
} as const;

export const journal = {
  posts: [
    { tag: "Filler", title: "ฉีดฟิลเลอร์ตรงไหนปัง\u00a0?", desc: "รวมตำแหน่งฟิลเลอร์ยอดนิยม ช่วยเติมเต็ม ปรับรูปหน้าให้ได้สัดส่วนสวยรับกับใบหน้า" },
    { tag: "Aftercare", title: "ดูแลผิวหลังเลเซอร์อย่างไร\u00a0?", desc: "เคล็ดลับดูแลผิวหลังทำเลเซอร์ ให้ผิวฟื้นตัวไว ลดการระคายเคือง เห็นผลดีที่สุด" },
    { tag: "Guide", title: "โบท็อกซ์ vs ฟิลเลอร์ ต่างกันอย่างไร\u00a0?", desc: "เข้าใจความต่างของโบท็อกซ์และฟิลเลอร์ เลือกทรีตเมนต์ให้ตรงกับปัญหาผิวของคุณ" },
    { tag: "Prep", title: "เตรียมผิวก่อนทำทรีตเมนต์", desc: "สิ่งที่ควรรู้และเตรียมตัวก่อนเข้ารับบริการ เพื่อผลลัพธ์ที่ปลอดภัยและสวยยั่งยืน" },
  ],
} as const;

export const footer = {
  copyright: "© The Icon Skin Clinic Udonthani",
} as const;
