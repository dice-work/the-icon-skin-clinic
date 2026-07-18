import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

const EXE = "/opt/pw-browsers/chromium-1194/chrome-linux/chrome";
const OUT = new URL("../public/images/", import.meta.url).pathname;

/* ---------- palettes ---------- */
const themes = {
  indigo: {
    bg: "radial-gradient(120% 120% at 20% 10%, #1a17b8 0%, #030190 45%, #06044d 100%)",
    blobs: ["#5b57 e0".replace(" ", ""), "#c8a15a", "#3f3bd0"],
    ink: "#ffffff",
    sub: "rgba(255,255,255,.72)",
    glass: "rgba(255,255,255,.12)",
    edge: "rgba(255,255,255,.35)",
  },
  blush: {
    bg: "radial-gradient(120% 120% at 80% 10%, #fbe9ef 0%, #f3d6df 40%, #e7c3d0 100%)",
    blobs: ["#f4d9e2", "#c8a15a", "#b9a7ea"],
    ink: "#4a2740",
    sub: "rgba(74,39,64,.6)",
    glass: "rgba(255,255,255,.45)",
    edge: "rgba(255,255,255,.8)",
  },
  lavender: {
    bg: "radial-gradient(120% 120% at 15% 15%, #ffffff 0%, #eeeefb 45%, #dcdcf6 100%)",
    blobs: ["#b9a7ea", "#c8a15a", "#8f8ae6"],
    ink: "#2b2960",
    sub: "rgba(43,41,96,.6)",
    glass: "rgba(255,255,255,.5)",
    edge: "rgba(255,255,255,.85)",
  },
  champagne: {
    bg: "radial-gradient(120% 120% at 80% 20%, #fbf3e4 0%, #efdcbf 45%, #e4cfa6 100%)",
    blobs: ["#e9d9b8", "#c8a15a", "#b9a7ea"],
    ink: "#5a4423",
    sub: "rgba(90,68,35,.6)",
    glass: "rgba(255,255,255,.45)",
    edge: "rgba(255,255,255,.85)",
  },
};

/* ---------- motifs (inline svg, currentColor) ---------- */
const motifs = {
  lift: `<path d="M32 20c0-9 8-15 18-15s18 6 18 16c0 12-9 20-9 30 0 6 3 9 3 14 0 8-6 12-12 12s-9-4-12-4-6 4-12 4-12-4-12-12c0-6 4-9 4-15 0-11-9-18-9-30" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M78 34l8-8m0 0h-9m9 0v9" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  droplet: `<path d="M50 8C40 26 26 40 26 58a24 24 0 0048 0C74 40 60 26 50 8z" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M40 58a10 10 0 0010 10" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" fill="none"/>`,
  sparkle: `<path d="M50 10l7 26 26 7-26 7-7 26-7-26-26-7 26-7z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><circle cx="80" cy="24" r="3" fill="currentColor"/><circle cx="22" cy="78" r="2.4" fill="currentColor"/>`,
  body: `<circle cx="50" cy="20" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M50 30c-12 0-18 8-18 22 0 10 4 14 4 24m28-46c12 0 18 8 18 22 0 10-4 14-4 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>`,
  wave: `<path d="M14 42c9-10 18-10 27 0s18 10 27 0 18-10 18-10M14 60c9-10 18-10 27 0s18 10 27 0 18-10 18-10" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>`,
  leaf: `<path d="M50 86C30 74 22 56 22 40c0-14 12-26 28-26s28 12 28 26c0 16-8 34-28 46z" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M50 26v52M50 44l16-10M50 58l-16-10" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`,
};

const grain = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.5'/></svg>`,
)}`;

function blobHtml(colors, w, h) {
  const spots = [
    { c: colors[0], s: w * 0.55, x: -w * 0.1, y: -h * 0.15, o: 0.7 },
    { c: colors[1], s: w * 0.4, x: w * 0.7, y: h * 0.55, o: 0.55 },
    { c: colors[2], s: w * 0.45, x: w * 0.55, y: -h * 0.2, o: 0.45 },
  ];
  return spots
    .map(
      (b) =>
        `<div style="position:absolute;width:${b.s}px;height:${b.s}px;left:${b.x}px;top:${b.y}px;background:${b.c};opacity:${b.o};filter:blur(${Math.round(
          b.s / 7,
        )}px);border-radius:46% 54% 60% 40% / 52% 44% 56% 48%"></div>`,
    )
    .join("");
}

function composition({ w, h, theme, motif, monogram = false, caption = "" }) {
  const t = themes[theme];
  const iconSize = Math.min(w, h) * 0.28;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  *{margin:0;box-sizing:border-box}
  @font-face{font-family:P;src:local('Poppins')}
  body{width:${w}px;height:${h}px;overflow:hidden;font-family:'Poppins','Prompt',sans-serif}
  .stage{position:relative;width:${w}px;height:${h}px;background:${t.bg};overflow:hidden}
  .grain{position:absolute;inset:0;background-image:url("${grain}");background-size:180px;mix-blend-mode:overlay;opacity:.12}
  .vig{position:absolute;inset:0;background:radial-gradient(120% 120% at 50% 40%,transparent 55%,rgba(0,0,0,.28));}
  .panel{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
    width:${Math.round(Math.min(w, h) * 0.62)}px;height:${Math.round(Math.min(w, h) * 0.62)}px;
    display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${h * 0.03}px;
    background:${t.glass};backdrop-filter:blur(10px);border:1.5px solid ${t.edge};
    border-radius:${Math.round(Math.min(w, h) * 0.12)}px;
    box-shadow:0 30px 80px -30px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.6);color:${t.ink}}
  .icon{width:${iconSize}px;height:${iconSize}px;color:${t.ink};filter:drop-shadow(0 6px 14px rgba(0,0,0,.25))}
  .mono{font-weight:700;letter-spacing:.16em;font-size:${Math.round(Math.min(w, h) * 0.05)}px;color:${t.ink}}
  .mono small{display:block;text-align:center;letter-spacing:.32em;font-weight:500;font-size:${Math.round(Math.min(w, h) * 0.022)}px;opacity:.7;margin-top:4px}
  .cap{position:absolute;left:${w * 0.06}px;bottom:${h * 0.07}px;color:${t.sub};font-weight:500;letter-spacing:.28em;font-size:${Math.round(Math.min(w, h) * 0.026)}px;text-transform:uppercase}
  .shine{position:absolute;inset:0;background:conic-gradient(from 210deg at 70% 20%,transparent,rgba(255,255,255,.16),transparent 30%)}
  .dot{position:absolute;border-radius:50%;background:${t.ink};opacity:.5}
  </style></head><body>
  <div class="stage">
    ${blobHtml(t.blobs, w, h)}
    <div class="shine"></div>
    <div class="dot" style="width:6px;height:6px;left:18%;top:24%"></div>
    <div class="dot" style="width:4px;height:4px;left:78%;top:30%"></div>
    <div class="dot" style="width:5px;height:5px;left:66%;top:74%"></div>
    <div class="panel">
      <svg class="icon" viewBox="0 0 100 100">${motifs[motif]}</svg>
      ${monogram ? `<div class="mono">THE ICON<small>SKIN CLINIC</small></div>` : ""}
    </div>
    ${caption ? `<div class="cap">${caption}</div>` : ""}
    <div class="grain"></div>
    <div class="vig"></div>
  </div></body></html>`;
}

function beforeAfter({ w, h, hueBefore, hueAfter, i }) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  *{margin:0;box-sizing:border-box}
  body{width:${w}px;height:${h}px;overflow:hidden;font-family:'Poppins','Prompt',sans-serif}
  .stage{position:relative;width:${w}px;height:${h}px;display:flex}
  .half{flex:1;position:relative;overflow:hidden}
  .before{background:radial-gradient(120% 120% at 30% 30%, hsl(${hueBefore},32%,72%), hsl(${hueBefore},28%,52%))}
  .after{background:radial-gradient(120% 120% at 70% 30%, hsl(${hueAfter},48%,86%), hsl(${hueAfter},40%,66%))}
  .tex{position:absolute;inset:0;background-image:url("${grain}");background-size:160px;mix-blend-mode:overlay;opacity:.18}
  .divider{position:absolute;left:50%;top:0;bottom:0;width:2px;background:rgba(255,255,255,.85);transform:translateX(-1px);box-shadow:0 0 20px rgba(0,0,0,.2)}
  .handle{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:${Math.round(w * 0.12)}px;height:${Math.round(w * 0.12)}px;border-radius:50%;background:rgba(255,255,255,.9);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;box-shadow:0 8px 24px rgba(0,0,0,.25);color:#030190;font-size:${Math.round(w * 0.05)}px}
  .lbl{position:absolute;bottom:${h * 0.06}px;color:rgba(255,255,255,.92);font-weight:600;letter-spacing:.18em;font-size:${Math.round(w * 0.045)}px}
  .lb{left:${w * 0.08}px}.la{right:${w * 0.08}px}
  .vig{position:absolute;inset:0;background:radial-gradient(120% 120% at 50% 40%,transparent 60%,rgba(0,0,0,.22))}
  </style></head><body><div class="stage">
    <div class="half before"><div class="tex"></div><div class="lbl lb">BEFORE</div></div>
    <div class="half after"><div class="tex"></div><div class="lbl la">AFTER</div></div>
    <div class="divider"></div>
    <div class="handle">&#8646;</div>
    <div class="vig"></div>
  </div></body></html>`;
}

const specs = [
  { file: "hero/slide-1.jpg", w: 1120, h: 840, theme: "indigo", motif: "lift", monogram: true, caption: "Ultra SMAS Lifting" },
  { file: "hero/slide-2.jpg", w: 1120, h: 840, theme: "blush", motif: "droplet", monogram: true, caption: "Glass Skin Laser" },
  { file: "program/face-care.jpg", w: 900, h: 562, theme: "blush", motif: "sparkle", caption: "Facial Care" },
  { file: "program/face-shape.jpg", w: 900, h: 562, theme: "lavender", motif: "lift", caption: "V-Shape" },
  { file: "program/body-care.jpg", w: 900, h: 562, theme: "champagne", motif: "body", caption: "Body Contour" },
  { file: "program/laser.jpg", w: 900, h: 562, theme: "indigo", motif: "wave", caption: "Laser Glow" },
  { file: "promotions/promo-1.jpg", w: 760, h: 760, theme: "indigo", motif: "sparkle", monogram: true },
  { file: "promotions/promo-2.jpg", w: 760, h: 760, theme: "blush", motif: "droplet" },
  { file: "promotions/promo-3.jpg", w: 760, h: 760, theme: "lavender", motif: "wave" },
  { file: "promotions/promo-4.jpg", w: 760, h: 760, theme: "champagne", motif: "leaf" },
  { file: "tips/tip-1.jpg", w: 900, h: 506, theme: "lavender", motif: "droplet", caption: "Beauty Tips" },
  { file: "tips/tip-2.jpg", w: 900, h: 506, theme: "blush", motif: "sparkle", caption: "Beauty Tips" },
  { file: "tips/tip-3.jpg", w: 900, h: 506, theme: "champagne", motif: "leaf", caption: "Beauty Tips" },
  { file: "tips/tip-4.jpg", w: 900, h: 506, theme: "indigo", motif: "wave", caption: "Beauty Tips" },
  { file: "og.png", w: 1200, h: 630, theme: "indigo", motif: "sparkle", monogram: true, caption: "Skin Clinic · Udonthani" },
];

const reviewHues = [30, 15, 345, 40, 20, 350, 28, 12];

const browser = await chromium.launch({ executablePath: EXE });
const page = await browser.newPage({ deviceScaleFactor: 1.6 });

for (const s of specs) {
  const dest = join(OUT, s.file);
  mkdirSync(dirname(dest), { recursive: true });
  await page.setViewportSize({ width: s.w, height: s.h });
  await page.setContent(composition(s), { waitUntil: "load" });
  await page.waitForTimeout(120);
  const isPng = s.file.endsWith(".png");
  await page.screenshot({
    path: dest,
    type: isPng ? "png" : "jpeg",
    quality: isPng ? undefined : 82,
    clip: { x: 0, y: 0, width: s.w, height: s.h },
  });
  console.log("✓", s.file);
}

for (let i = 0; i < reviewHues.length; i++) {
  const dest = join(OUT, `reviews/review-${i + 1}.jpg`);
  mkdirSync(dirname(dest), { recursive: true });
  const w = 760, h = 760;
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(
    beforeAfter({ w, h, hueBefore: reviewHues[i], hueAfter: reviewHues[i] + 6, i }),
    { waitUntil: "load" },
  );
  await page.waitForTimeout(80);
  await page.screenshot({
    path: dest,
    type: "jpeg",
    quality: 82,
    clip: { x: 0, y: 0, width: w, height: h },
  });
  console.log("✓", `reviews/review-${i + 1}.jpg`);
}

await browser.close();
console.log("done");
