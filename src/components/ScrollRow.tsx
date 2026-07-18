"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "./icons";

/**
 * Horizontal snap carousel with prev/next controls.
 * On wide screens the items sit in a row; when they overflow, the arrows scroll.
 */
export function ScrollRow({
  children,
  ariaLabel,
}: {
  children: React.ReactNode;
  ariaLabel: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    const amount = Math.min(el.clientWidth * 0.8, 340);
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="ก่อนหน้า"
        onClick={() => scrollBy(-1)}
        className="absolute -left-2 top-1/2 z-10 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white text-brand shadow-lg ring-1 ring-black/5 transition hover:bg-brand hover:text-cream md:grid"
      >
        <ChevronLeft className="size-5" />
      </button>

      <div
        ref={ref}
        role="group"
        aria-label={ariaLabel}
        className="snap-row [grid-auto-columns:85%] sm:[grid-auto-columns:45%] lg:[grid-auto-columns:calc((100%-3.75rem)/4)]"
      >
        {children}
      </div>

      <button
        type="button"
        aria-label="ถัดไป"
        onClick={() => scrollBy(1)}
        className="absolute -right-2 top-1/2 z-10 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white text-brand shadow-lg ring-1 ring-black/5 transition hover:bg-brand hover:text-cream md:grid"
      >
        <ChevronRight className="size-5" />
      </button>
    </div>
  );
}
