"use client";

import { useState } from "react";
import { reviews } from "@/lib/content";
import { Split } from "./icons";

export function Reviews() {
  const [caseIdx, setCaseIdx] = useState(0);
  const [pos, setPos] = useState(50);
  const label = reviews.cases[caseIdx];

  return (
    <section id="reviews" className="on-dark section-dark">
      <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: 72, alignItems: "center" }}>
        <div className="rv" style={{ flex: "1 1 420px", minWidth: 0 }}>
          <p className="eyebrow">Reviews</p>
          <h2 className="serif h2">Real <span style={{ fontStyle: "italic" }}>results</span></h2>
          <p className="lede" style={{ marginTop: 24, maxWidth: 420 }}>{reviews.intro}</p>

          <div role="group" aria-label="เลือกทรีตเมนต์" style={{ marginTop: 36, display: "flex", flexWrap: "wrap", gap: 10 }}>
            {reviews.cases.map((c, i) => (
              <button
                key={c}
                type="button"
                className={`chip ${i === caseIdx ? "on" : ""}`}
                aria-pressed={i === caseIdx}
                onClick={() => { setCaseIdx(i); setPos(50); }}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Placeholder — replace with a real, consented customer quote */}
          <figure style={{ margin: "48px 0 0", paddingTop: 28, borderTop: "1px solid var(--line-dark)" }}>
            <blockquote style={{ margin: 0, fontSize: 22, fontWeight: 300, lineHeight: 1.7 }}>[คำรีวิวจริงจากลูกค้า — {label}]</blockquote>
            <figcaption className="label" style={{ marginTop: 16, color: "var(--gold)" }}>[ชื่อลูกค้า] · {label}</figcaption>
          </figure>
        </div>

        <div className="rv" style={{ flex: "1 1 520px", minWidth: 0 }}>
          <div className="ba">
            <div className="ba-layer" style={{ backgroundColor: "#1A1B4F", color: "rgba(246,242,234,.6)" }}>[รูปก่อนทำ — {label}]</div>
            <div className="ba-layer" style={{ backgroundColor: "#2C2E7A", color: "rgba(246,242,234,.75)", clipPath: `inset(0 0 0 ${pos}%)` }}>[รูปหลังทำ — {label}]</div>
            <span className="ba-tag" style={{ left: 24 }}>BEFORE</span>
            <span className="ba-tag" style={{ right: 24 }}>AFTER</span>
            <div aria-hidden="true" style={{ position: "absolute", top: 0, bottom: 0, left: `${pos}%`, width: 1, background: "var(--gold)" }} />
            <input
              className="ba-range"
              type="range"
              min={2}
              max={98}
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              aria-label="เลื่อนเพื่อเทียบก่อนและหลัง"
            />
            <span className="ba-knob" aria-hidden="true" style={{ left: `${pos}%` }}><Split /></span>
          </div>
        </div>
      </div>
    </section>
  );
}
