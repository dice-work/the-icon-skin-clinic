"use client";

import { useState } from "react";
import type { Dict } from "@/lib/content";
import { Arrow } from "./icons";

const no = (i: number) => String(i + 1).padStart(2, "0");

export function Treatments({ c }: { c: Dict }) {
  const treatments = c.treatments;
  const [active, setActive] = useState(0);

  return (
    <section id="treatments" className="band band-sand">
      <div className="wrap">
        <div className="sec-head rv">
          <div>
            <p className="eyebrow">{c.heads.treatments.eyebrow}</p>
            <h2 className="serif h2">{c.heads.treatments.title} <span style={{ fontStyle: "italic" }}>{c.heads.treatments.em}</span></h2>
          </div>
          <p className="lede">{treatments.intro}</p>
        </div>

        <div className="split">
          <div className="rv" style={{ flex: "1 1 560px", minWidth: 0, borderTop: "1px solid var(--line)" }}>
            {treatments.items.map((it, i) => (
              <button
                key={it.tag}
                type="button"
                className={`row ${i === active ? "on" : ""}`}
                aria-pressed={i === active}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <span className="serif num-sm" style={{ color: "var(--red)" }}>{no(i)}</span>
                <span className="t" style={{ display: "block", minWidth: 0 }}>
                  <span style={{ display: "block", fontSize: "clamp(24px, 2.6vw, 38px)", fontWeight: 300, lineHeight: 1.35 }}>{it.name}</span>
                  <span className="label" style={{ display: "block", marginTop: 4, opacity: 0.7 }}>{it.tag}</span>
                </span>
                <Arrow className="ar" size={28} strokeWidth={1.2} />
              </button>
            ))}
          </div>

          <div className="stage rv">
            <div aria-hidden="true" className="orb" style={{ position: "absolute", width: "90%", aspectRatio: 1, left: "20%", top: "-10%", borderRadius: "50%", background: "radial-gradient(circle, rgba(75,71,214,.9), rgba(3,1,144,0) 68%)", filter: "blur(10px)" }} />
            <div aria-hidden="true" className="orb" style={{ position: "absolute", width: "60%", aspectRatio: 1, left: "-15%", bottom: "-12%", borderRadius: "50%", background: "radial-gradient(circle, rgba(201,169,110,.45), rgba(201,169,110,0) 70%)", animationDelay: "-4s" }} />
            {treatments.items.map((it, i) => (
              <div key={it.tag} className={`panel ${i === active ? "on" : ""}`} aria-hidden={i !== active}>
                <div className="pin">
                  <span className="serif num-xl" style={{ color: "rgba(246,242,234,.92)" }}>{no(i)}</span>
                  <div>
                    <p className="label" style={{ margin: 0, color: "var(--gold)" }}>{it.tag}</p>
                    <p style={{ margin: "14px 0 0", fontSize: 19, fontWeight: 300, lineHeight: 1.75, color: "rgba(246,242,234,.86)" }}>{it.desc}</p>
                    <a href="#visit" tabIndex={i === active ? 0 : -1} className="link-gold focus-gold" style={{ marginTop: 28, display: "inline-flex", alignItems: "center", gap: 12, minHeight: 44, fontSize: 14, letterSpacing: ".06em", paddingBottom: 0 }}>
                      {c.ui.readMore} <Arrow size={16} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
