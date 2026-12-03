/**
 * All page copy, in Thai (default, served at /) and English (served at /en).
 * `en` must have the same shape as `th`, so a missing translation is a type error.
 * English labels (treatment names, tags) are design copy — confirm with the clinic.
 */

const th = {
  meta: {
    title: "The Icon Skin Clinic Udonthani | คลินิกความงาม เซ็นทรัลอุดรธานี",
    description:
      "The Icon Skin Clinic อุดรธานี คลินิกความงามครบวงจร ดูแลปัญหาผิว สิว ฝ้า กระ ริ้วรอย ยกกระชับผิว ปรับรูปหน้า และกำจัดขน ที่เซ็นทรัลอุดรธานี",
  },
  ui: {
    mainNav: "เมนูหลัก",
    home: "หน้าแรก",
    openMenu: "เปิดเมนู",
    closeMenu: "ปิดเมนู",
    book: "นัดหมายปรึกษา",
    consult: "ปรึกษาฟรี",
    readMore: "อ่านเพิ่มเติม",
    readOn: "อ่านต่อ",
    allArticles: "บทความทั้งหมด",
    priceFrom: "เริ่มต้น",
    price: "ราคา",
    askPrice: "สอบถาม",
    call: "โทร",
    chat: "แชท",
    map: "แผนที่",
    carousel: "แบนเนอร์และโปรโมชัน",
    prevSlide: "สไลด์ก่อนหน้า",
    nextSlide: "สไลด์ถัดไป",
    goToSlide: "ไปสไลด์ที่ {n}",
    bannerPlaceholder: "ตัวอย่าง · ใส่แบนเนอร์โปรโมชันจริง 1942×809",
    pickTreatment: "เลือกทรีตเมนต์",
    reviewQuote: "[คำรีวิวจริงจากลูกค้า — {case}]",
    customerName: "[ชื่อลูกค้า]",
    beforePhoto: "[รูปก่อนทำ — {case}]",
    afterPhoto: "[รูปหลังทำ — {case}]",
    compare: "เลื่อนเพื่อเทียบก่อนและหลัง",
    switchLang: { label: "EN", href: "/en", aria: "English version" },
    featured: "แนะนำ",
    before: "ก่อน",
    after: "หลัง",
  },
  // Section headings: title + emphasised word (italic / wine red)
  heads: {
    hero: ["The art of", "ageless", "radiance."], // kept in English on purpose
    treatments: { eyebrow: "โปรแกรมดูแลผิว", title: "ทรีตเมนต์", em: "ซิกเนเจอร์" },
    promotions: { eyebrow: "โปรโมชัน", title: "Seasonal", em: "privileges" }, // heading kept in English
    reviews: { eyebrow: "รีวิว", title: "ผลลัพธ์", em: "จริง" },
    journal: { eyebrow: "เคล็ดลับความงาม", title: "บทความ", em: "น่ารู้" },
    visit: "เยี่ยมชมคลินิก",
  },
  nav: [
    { label: "ทรีตเมนต์", href: "#treatments" },
    { label: "โปรโมชัน", href: "#promotions" },
    { label: "รีวิว", href: "#reviews" },
    { label: "บทความ", href: "#journal" },
    { label: "ติดต่อ", href: "#visit" },
  ],
  hero: {
    eyebrow: "The Icon Clinic Udonthani · ปีที่ 11",
    slogan: "ทีเดียวจบ ครบทุกความสวย",
    body: "ก้าวสู่ปีที่ 11 ด้วยความมุ่งมั่นที่จะดูแลคุณให้ดีที่สุดเสมอ — ดูแลผิว สิว ฝ้า กระ ริ้วรอย ยกกระชับ และปรับรูปหน้า โดยทีมแพทย์",
    portrait: { src: "/images/hero/portrait.webp", width: 2316, height: 2716, alt: "ผิวกระจ่างใส เป็นธรรมชาติ" },
    card: { tag: "ซิกเนเจอร์", title: "Ultra SMAS Lifting", note: "ยกกระชับผิวหน้า ไม่ต้องผ่าตัด" },
  },
  /** Top slideshow. Real banners are images at 1942x809; the promo slides are placeholders. */
  banners: [
    { kind: "image" as const, src: "/images/banner/main-banner.png", width: 1942, height: 809, alt: "The Icon Clinic Udonthani — ก้าวสู่ปีที่ 11 ด้วยความมุ่งมั่นที่จะดูแลคุณให้ดีที่สุดเสมอ" },
    { kind: "promo" as const, tone: "wine", eyebrow: "จำนวนจำกัด · ธันวาคม", title: "โปรโมชัน", italic: "ธันวาคม", note: "ดีลพิเศษรับสิ้นปี สอบถามรายละเอียดได้ที่คลินิก", cta: { label: "ดูโปรโมชัน", href: "#promotions" } },
    { kind: "promo" as const, tone: "royal", eyebrow: "ทรีตเมนต์ซิกเนเจอร์", title: "Ultra SMAS", italic: "Lifting", note: "ยกกระชับผิวหน้า ไม่ต้องผ่าตัด", cta: { label: "ปรึกษาฟรี", href: "#visit" } },
  ],
  marquee: ["Ultra SMAS Lifting", "Glass Skin Laser", "Meso Fat", "Ultra Q", "Face Contour", "Body Sculpt"],
  treatments: {
    intro: "ดูแลทุกปัญหาผิวและรูปหน้า ด้วยเทคโนโลยีและทีมแพทย์ผู้เชี่ยวชาญ",
    // name: big row title · tag: small label under it and on the detail card
    items: [
      { name: "ดูแลปัญหาบนใบหน้า", tag: "สิว · ฝ้า · ริ้วรอย", desc: "สยบทุกปัญหาผิว สิว ริ้วรอย ร่องลึก ดูแลปัญหา ฝ้า กระ จุดด่างดำ" },
      { name: "ปรับรูปหน้าเรียว", tag: "ยก · กระชับ · หน้าเรียว", desc: "ยกกระชับ ลดเหนียง ปรับรูปหน้าให้เรียวได้รูป ดูอ่อนเยาว์" },
      { name: "ดูแลรูปร่าง", tag: "สลายไขมันเฉพาะจุด", desc: "สลายไขมันเฉพาะจุด กระชับสัดส่วน อย่างปลอดภัย" },
      { name: "เลเซอร์ผิวใส", tag: "รอยสิว · รูขุมขน · ผิวใส", desc: "ลดรอยสิว รูขุมขน ผิวกระจ่างใสขึ้นอย่างเป็นธรรมชาติ" },
    ],
  },
  promotions: {
    intro: "โปรโมชันแนะนำประจำเดือน สอบถามรายละเอียดและเงื่อนไขได้ที่คลินิก",
    // price "" renders as ui.askPrice
    cards: [
      { tag: "จำนวนจำกัด", title: "โปรธันวาคม", note: "ดีลพิเศษรับสิ้นปี", price: "" },
      { tag: "ปรับรูปหน้า", title: "Meso Fat", note: "สลายไขมันหน้าเรียว", price: "฿1,499" },
      { tag: "ยกกระชับ", title: "Ultra Q", note: "ยกกระชับผิวหน้า", price: "฿1,999" },
      { tag: "ซิกเนเจอร์", title: "เซ็ตซิกเนเจอร์", note: "ครบทุกความสวยในเซ็ตเดียว", price: "" },
    ],
  },
  reviews: {
    intro: "ลากเส้นกลางภาพเพื่อเทียบผลลัพธ์ก่อนและหลังทำทรีตเมนต์",
    // Placeholders until real, consented before/after photos and quotes are supplied.
    cases: ["ยกกระชับผิวหน้า", "เลเซอร์ผิวใส", "ปรับรูปหน้าเรียว"],
  },
  journal: {
    posts: [
      { tag: "ฟิลเลอร์", title: "ฉีดฟิลเลอร์ตรงไหนปัง ?", desc: "รวมตำแหน่งฟิลเลอร์ยอดนิยม ช่วยเติมเต็ม ปรับรูปหน้าให้ได้สัดส่วนสวยรับกับใบหน้า" },
      { tag: "ดูแลหลังทำ", title: "ดูแลผิวหลังเลเซอร์อย่างไร ?", desc: "เคล็ดลับดูแลผิวหลังทำเลเซอร์ ให้ผิวฟื้นตัวไว ลดการระคายเคือง เห็นผลดีที่สุด" },
      { tag: "คู่มือ", title: "โบท็อกซ์ vs ฟิลเลอร์ ต่างกันอย่างไร ?", desc: "เข้าใจความต่างของโบท็อกซ์และฟิลเลอร์ เลือกทรีตเมนต์ให้ตรงกับปัญหาผิวของคุณ" },
      { tag: "เตรียมตัว", title: "เตรียมผิวก่อนทำทรีตเมนต์", desc: "สิ่งที่ควรรู้และเตรียมตัวก่อนเข้ารับบริการ เพื่อผลลัพธ์ที่ปลอดภัยและสวยยั่งยืน" },
    ],
  },
  visit: { accent: "ที่เดียวจบ", rest: "ครบทุกความสวย", hours: "เปิดทุกวัน 11.30 – 20.00 น." },
  address: "ชั้น 3 ศูนย์การค้าเซ็นทรัล อุดรธานี",
  copyright: "© The Icon Skin Clinic Udonthani",
};

export type Dict = typeof th;

const en: Dict = {
  meta: {
    title: "The Icon Skin Clinic Udonthani | Aesthetic clinic at Central Udon Thani",
    description:
      "The Icon Skin Clinic Udon Thani — a full-service aesthetic clinic at Central Udon Thani for acne, melasma, freckles, wrinkles, skin lifting, facial contouring and hair removal.",
  },
  ui: {
    mainNav: "Main menu",
    home: "Home",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    book: "Book now",
    consult: "Free consultation",
    readMore: "Learn more",
    readOn: "Read more",
    allArticles: "All articles",
    priceFrom: "From",
    price: "Price",
    askPrice: "Ask us",
    call: "Call",
    chat: "Chat",
    map: "Map of",
    carousel: "Banners and promotions",
    prevSlide: "Previous slide",
    nextSlide: "Next slide",
    goToSlide: "Go to slide {n}",
    bannerPlaceholder: "Sample · real promotion banner goes here, 1942×809",
    pickTreatment: "Choose a treatment",
    reviewQuote: "[A real customer review — {case}]",
    customerName: "[Customer name]",
    beforePhoto: "[Before photo — {case}]",
    afterPhoto: "[After photo — {case}]",
    compare: "Slide to compare before and after",
    switchLang: { label: "TH", href: "/", aria: "ภาษาไทย" },
    featured: "Featured",
    before: "Before",
    after: "After",
  },
  heads: {
    hero: ["The art of", "ageless", "radiance."],
    treatments: { eyebrow: "Skin Program", title: "Signature", em: "treatments" },
    promotions: { eyebrow: "Promotions", title: "Seasonal", em: "privileges" },
    reviews: { eyebrow: "Reviews", title: "Real", em: "results" },
    journal: { eyebrow: "Beauty Tips", title: "The", em: "journal" },
    visit: "Visit the clinic",
  },
  nav: [
    { label: "Treatments", href: "#treatments" },
    { label: "Promotions", href: "#promotions" },
    { label: "Reviews", href: "#reviews" },
    { label: "Journal", href: "#journal" },
    { label: "Contact", href: "#visit" },
  ],
  hero: {
    eyebrow: "The Icon Clinic Udonthani · Year 11",
    slogan: "Every kind of beauty, in one visit.",
    body: "Entering our 11th year, still committed to giving you the very best care — skin, acne, melasma, freckles, wrinkles, lifting and facial contouring, by our team of doctors.",
    portrait: { ...th.hero.portrait, alt: "Clear, naturally radiant skin" },
    card: { tag: "Signature", title: "Ultra SMAS Lifting", note: "Non-surgical face lifting" },
  },
  banners: [
    { kind: "image", src: "/images/banner/main-banner.png", width: 1942, height: 809, alt: "The Icon Clinic Udonthani — entering our 11th year, committed to the very best care" },
    { kind: "promo", tone: "wine", eyebrow: "Limited · December", title: "December", italic: "Promotion", note: "Year-end offers — ask the clinic for details", cta: { label: "See promotions", href: "#promotions" } },
    { kind: "promo", tone: "royal", eyebrow: "Signature treatment", title: "Ultra SMAS", italic: "Lifting", note: "Non-surgical face lifting", cta: { label: "Free consultation", href: "#visit" } },
  ],
  marquee: th.marquee,
  treatments: {
    intro: "Care for every skin and facial concern, with modern technology and an experienced medical team.",
    items: [
      { name: "Face Care", tag: "Acne · Melasma · Wrinkles", desc: "Treats acne, fine lines and deep wrinkles, plus melasma, freckles and dark spots." },
      { name: "Face Contour", tag: "Lift · Slim · Define", desc: "Lifts and firms, reduces a double chin and slims the face for a younger look." },
      { name: "Body Sculpt", tag: "Targeted fat reduction", desc: "Safely reduces stubborn fat in targeted areas and firms your body shape." },
      { name: "Laser Clarity", tag: "Scars · Pores · Glow", desc: "Fades acne scars, refines pores and brings out a naturally brighter complexion." },
    ],
  },
  promotions: {
    intro: "This month's featured offers. Ask the clinic for details and conditions.",
    cards: [
      { tag: "Limited", title: "December Promotion", note: "Special year-end deals", price: "" },
      { tag: "Contour", title: "Meso Fat", note: "Fat reduction for a slimmer face", price: "฿1,499" },
      { tag: "Lifting", title: "Ultra Q", note: "Face lifting and firming", price: "฿1,999" },
      { tag: "Signature", title: "Signature Set", note: "Everything you need in one set", price: "" },
    ],
  },
  reviews: {
    intro: "Drag the line across the photo to compare results before and after treatment.",
    cases: ["Face lifting", "Laser clarity", "Face contouring"],
  },
  journal: {
    posts: [
      { tag: "Filler", title: "Where does filler work best?", desc: "The most popular filler areas, and how they restore volume and balance your features." },
      { tag: "Aftercare", title: "How to care for skin after laser", desc: "Aftercare tips to help skin recover faster, calm irritation and get the best results." },
      { tag: "Guide", title: "Botox vs filler: what's the difference?", desc: "Understand how Botox and filler differ, so you can choose the right treatment for you." },
      { tag: "Prep", title: "Preparing your skin for treatment", desc: "What to know and do before your appointment, for safe and lasting results." },
    ],
  },
  visit: { accent: "One place", rest: "for every kind of beauty", hours: "Open daily 11:30 – 20:00" },
  address: "3rd floor, Central Udon Thani",
  copyright: "© The Icon Skin Clinic Udonthani",
};

export const locales = { th, en };
export type Locale = keyof typeof locales;

/** Fills "{name}" slots in a UI string, e.g. fill(ui.goToSlide, { n: 2 }). */
export const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k: string) => String(v[k]));
