/**
 * Central site configuration.
 * Edit these values to update contact info, SEO defaults, and the canonical URL.
 */
export const site = {
  name: "The Icon Skin Clinic Udonthani",
  shortName: "The Icon Clinic",
  tagline: "ก้าวสู่ปีที่ 11 ด้วยความมุ่งมั่นที่จะดูแลคุณให้ดีที่สุดเสมอ",
  slogan: "ทีเดียวจบ ครบทุกความสวย",
  // Update this to your real domain before deploying (used for canonical URLs, OG, sitemap).
  url: "https://www.theiconskin.com",
  locale: "th_TH",
  lang: "th",
  description:
    "The Icon Skin Clinic อุดรธานี คลินิกความงามครบวงจร ดูแลปัญหาผิว สิว ฝ้า กระ ริ้วรอย ยกกระชับผิว ปรับรูปหน้า และกำจัดขน ที่เซ็นทรัลอุดรธานี",
  keywords: [
    "คลินิกความงามอุดรธานี",
    "The Icon Clinic",
    "รักษาสิว อุดรธานี",
    "ยกกระชับผิว",
    "ฟิลเลอร์ โบท็อกซ์ อุดรธานี",
    "เลเซอร์ผิว อุดรธานี",
    "เซ็นทรัลอุดรธานี",
  ],
  telephone: "099-226-1444",
  telephoneHref: "+66992261444",
  hours: "จ.–อา. 11.30 – 20.00 น.",
  hoursSchema: "Mo-Su 11:30-20:00",
  address: {
    street: "ชั้น 3 ศูนย์การค้าเซ็นทรัล อุดรธานี",
    city: "อุดรธานี",
    region: "อุดรธานี",
    postalCode: "41000",
    country: "TH",
  },
  // Used for the map embed + LocalBusiness schema. Swap for the exact clinic pin if you have it.
  mapQuery: "The Icon Clinic Central Udonthani",
  geo: { lat: 17.4025, lng: 102.7877 },
  social: {
    facebook: "https://www.facebook.com/theiconskinth",
    facebookName: "The Icon Clinic Udonthani",
    line: "https://nav.cx/fsHFaDK",
    messenger: "https://m.me/theiconskinth",
    instagram: "https://www.instagram.com/theiconclinicth",
  },
} as const;

export type Site = typeof site;
