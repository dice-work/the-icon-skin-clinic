"use client";

import { useState } from "react";
import { fill, type Dict } from "@/lib/content";
import { Split } from "./icons";

export function Reviews({ c }: { c: Dict }) {
  const reviews = c.reviews;
  const [caseIdx, setCaseIdx] = useState(0);
  const [pos, setPos] = useState(50);
  const label = reviews.cases[caseIdx];

  return (
    <section id="reviews" className="band band-blush">
      <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: 72, alignItems: "center" }}>
        <div className="rv" style={{ flex: "1 1 420px", minWidth: 0 }}>
          <p className="eyebrow">{c.heads.reviews.eyebrow}</p>
          <h2 className="serif h2">{c.heads.reviews.title} <span style={{ fontStyle: "italic" }}>{c.heads.reviews.em}</span></h2>
          <p className="lede" style={{ marginTop: 24, maxWidth: 420 }}>{reviews.intro}</p>

          <div role="group" aria-label={c.ui.pickTreatment} style={{ marginTop: 36, display: "flex", flexWrap: "wrap", gap: 10 }}>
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
          <figure style={{ margin: "48px 0 0", paddingTop: 28, borderTop: "1px solid var(--line)" }}>
            <blockquote className="quote" style={{ margin: 0, fontSize: 22, fontWeight: 300, lineHeight: 1.7 }}>{fill(c.ui.reviewQuote, { case: label })}</blockquote>
            <figcaption className="label" style={{ marginTop: 16, color: "var(--red)" }}>{c.ui.customerName} · {label}</figcaption>
          </figure>
        </div>

        <div className="rv" style={{ flex: "1 1 520px", minWidth: 0 }}>
          <div className="ba">
            <div className="ba-layer" style={{ backgroundColor: "#DCE0E8", color: "var(--muted)" }}>{fill(c.ui.beforePhoto, { case: label })}</div>
            <div className="ba-layer" style={{ backgroundColor: "#C2C8D4", color: "var(--navy)", clipPath: `inset(0 0 0 ${pos}%)` }}>{fill(c.ui.afterPhoto, { case: label })}</div>
            <span className="ba-tag" style={{ left: 24 }}>{c.ui.before}</span>
            <span className="ba-tag" style={{ right: 24 }}>{c.ui.after}</span>
            <div aria-hidden="true" style={{ position: "absolute", top: 0, bottom: 0, left: `${pos}%`, width: 1, background: "var(--red)" }} />
            <input
              className="ba-range"
              type="range"
              min={2}
              max={98}
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              aria-label={c.ui.compare}
            />
            <span className="ba-knob" aria-hidden="true" style={{ left: `${pos}%` }}><Split /></span>
          </div>
        </div>
      </div>
    </section>
  );
}
