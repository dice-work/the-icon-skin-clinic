"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { fill, type Dict } from "@/lib/content";
import { Arrow } from "./icons";

export function Banner({ c }: { c: Dict }) {
  const banners = c.banners;
  const n = banners.length;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (k: number) => setI((k + n) % n);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((k) => (k + 1) % n), 5000);
    return () => clearInterval(t);
  }, [paused, n]);

  return (
    <section className="wrap fade banner-wrap" aria-roledescription="carousel" aria-label={c.ui.carousel}>
      <div
        className="banner"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {banners.map((b, k) => (
          <div
            key={k}
            className={`slide ${k === i ? "on" : ""} ${b.kind === "promo" ? `slide-${b.tone}` : ""}`}
            aria-roledescription="slide"
            aria-label={`${k + 1} / ${n}`}
            aria-hidden={k !== i}
          >
            {b.kind === "image" ? (
              <Image src={b.src} alt={b.alt} width={b.width} height={b.height} priority={k === 0} sizes="(max-width: 1360px) 100vw, 1280px" />
            ) : (
              <>
                <div aria-hidden="true" className="orb slide-orb" />
                <div className="slide-copy">
                  <p className="label" style={{ margin: 0, color: "var(--gold)" }}>{b.eyebrow}</p>
                  <p className="serif slide-title">{b.title} <span style={{ fontStyle: "italic" }}>{b.italic}</span></p>
                  <p className="slide-note">{b.note}</p>
                  <a className="slide-cta" href={b.cta.href} tabIndex={k === i ? 0 : -1}>{b.cta.label} <Arrow size={16} /></a>
                </div>
                {/* Placeholder slot: replace with real promotion artwork (1942x809) */}
                <span className="slide-ph">{c.ui.bannerPlaceholder}</span>
              </>
            )}
          </div>
        ))}

        <button type="button" className="car-btn" style={{ left: 20 }} onClick={() => go(i - 1)} aria-label={c.ui.prevSlide}>
          <span style={{ display: "flex", transform: "scaleX(-1)" }}><Arrow /></span>
        </button>
        <button type="button" className="car-btn" style={{ right: 20 }} onClick={() => go(i + 1)} aria-label={c.ui.nextSlide}>
          <Arrow />
        </button>
        <div className="car-dots">
          {banners.map((_, k) => (
            <button key={k} type="button" className={`dot ${k === i ? "on" : ""}`} onClick={() => go(k)} aria-label={fill(c.ui.goToSlide, { n: k + 1 })} aria-current={k === i} />
          ))}
        </div>
      </div>
    </section>
  );
}
