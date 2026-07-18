"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { hero } from "@/lib/content";
import { ASSETS_AVAILABLE } from "@/lib/images";
import { ChevronLeft, ChevronRight } from "./icons";

const slides = hero.slides;

export function Hero() {
  const [index, setIndex] = useState(0);
  const count = slides.length;
  const visualRef = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (dir: number) => setIndex((i) => (i + dir + count) % count),
    [count],
  );

  useEffect(() => {
    if (count < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), 6500);
    return () => clearInterval(id);
  }, [count]);

  const onMove = (e: React.MouseEvent) => {
    const el = visualRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  };
  const onLeave = () => {
    if (visualRef.current) visualRef.current.style.transform = "";
  };

  const copyRef = useRevealRef();
  const slide = slides[index];

  return (
    <section aria-label="บริการเด่น" className="relative isolate overflow-hidden pb-14 pt-4 md:pb-20 md:pt-6">
      <div className="container-x">
        <div className="grid items-center gap-8 md:grid-cols-2">
          {/* Copy */}
          <div className="max-w-xl" data-reveal="" ref={copyRef}>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white/60 px-4 py-1.5 text-xs font-medium tracking-wide text-brand backdrop-blur">
              <span className="size-1.5 animate-pulse rounded-full bg-accent" />
              {slide.eyebrow} · THE ICON SKIN CLINIC
            </span>

            <h2 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl">
              <span className="text-gradient">{slide.title}</span>
            </h2>
            <p className="mt-4 text-lg font-medium text-ink md:text-2xl">
              {slide.subtitle}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/70 md:text-base">
              {slide.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={slide.cta.href}
                className="btn-lux inline-flex items-center justify-center rounded-full bg-brand px-8 py-3.5 text-sm font-medium text-cream shadow-lg shadow-brand/30 transition-transform hover:-translate-y-0.5"
              >
                {slide.cta.label}
              </a>
              <a
                href="#program"
                className="inline-flex items-center justify-center rounded-full border border-brand/20 bg-white/50 px-7 py-3.5 text-sm font-medium text-brand backdrop-blur transition-colors hover:bg-white"
              >
                ดูบริการทั้งหมด
              </a>
            </div>

            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4">
              {[
                { n: "10K+", l: "ลูกค้าไว้วางใจ" },
                { n: "20+", l: "ทรีตเมนต์" },
                { n: "4.9★", l: "คะแนนรีวิว" },
              ].map((s) => (
                <div key={s.l} className="ring-lux rounded-2xl bg-white px-3 py-3 text-center shadow-[0_12px_30px_-18px_rgba(3,1,144,0.4)]">
                  <dt className="text-xl font-bold text-brand">{s.n}</dt>
                  <dd className="mt-0.5 text-[11px] text-ink/60">{s.l}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Visual */}
          <div className="relative mx-auto w-full max-w-lg" onMouseMove={onMove} onMouseLeave={onLeave}>
            <div
              ref={visualRef}
              className="ring-lux relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl shadow-brand/30 transition-transform duration-300 ease-out will-change-transform"
            >
              {ASSETS_AVAILABLE && slide.image ? (
                slides.map((s, i) => (
                  <Image
                    key={s.image}
                    src={s.image}
                    alt={`${s.title} — ${s.subtitle}`}
                    fill
                    priority={i === 0}
                    sizes="(max-width: 768px) 100vw, 512px"
                    className={`object-cover transition-opacity duration-700 ${
                      i === index ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ))
              ) : (
                <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-brand via-brand-700 to-accent/80 text-cream">
                  <div className="text-5xl font-bold">
                    THE <span className="text-accent">ICON</span>
                  </div>
                </div>
              )}

              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl bg-white/70 p-3 backdrop-blur-md ring-1 ring-white/60">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand text-cream">
                  ✦
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-brand">{slide.title}</p>
                  <p className="text-xs text-ink/60">Premium aesthetic treatment</p>
                </div>
              </div>
            </div>

            <div className="absolute -left-4 top-8 hidden animate-[float_9s_ease-in-out_infinite] rounded-2xl bg-white/70 px-4 py-3 shadow-lg ring-1 ring-white/60 backdrop-blur-md md:block">
              <p className="text-xs font-semibold text-brand">SMAS Lifting</p>
              <p className="text-[10px] text-ink/60">ยกกระชับ ไม่ต้องผ่าตัด</p>
            </div>

            {count > 1 && (
              <>
                <button
                  type="button"
                  aria-label="ก่อนหน้า"
                  onClick={() => go(-1)}
                  className="absolute -left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-brand shadow-lg ring-1 ring-black/5 backdrop-blur transition hover:bg-white"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  aria-label="ถัดไป"
                  onClick={() => go(1)}
                  className="absolute -right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-brand shadow-lg ring-1 ring-black/5 backdrop-blur transition hover:bg-white"
                >
                  <ChevronRight className="size-5" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {count > 1 && (
        <div className="mt-8 flex justify-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`ไปสไลด์ที่ ${i + 1}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-7 bg-brand" : "w-2 bg-brand/30"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}

/** reveals the copy block shortly after mount */
function useRevealRef() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const t = setTimeout(() => el.classList.add("is-visible"), 80);
    return () => clearTimeout(t);
  }, []);
  return ref;
}
