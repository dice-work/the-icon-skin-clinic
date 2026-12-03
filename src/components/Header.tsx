"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Dict } from "@/lib/content";
import { site } from "@/lib/site";
import { Flag } from "./icons";

export function Header({ c }: { c: Dict }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="nav-shell fade">
      <div className="wrap nav">
        <div className="nav-brand">
          <button
            type="button"
            className={`burger ${open ? "on" : ""}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? c.ui.closeMenu : c.ui.openMenu}
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
          <a href="#" aria-label={`${site.name} — ${c.ui.home}`} className="focus-gold" onClick={close}>
            <Image src="/images/logo/logo.png" alt={site.name} width={1536} height={1024} priority style={{ height: 44, width: "auto" }} />
          </a>
        </div>
        <nav className="nav-links" aria-label={c.ui.mainNav}>
          {c.nav.map((n) => (
            <a key={n.href} href={n.href}>{n.label}</a>
          ))}
        </nav>
        <div className="nav-end">
          <a className="lang-switch" href={c.ui.switchLang.href} hrefLang={c.ui.switchLang.label.toLowerCase()} aria-label={c.ui.switchLang.aria}><Flag code={c.ui.switchLang.label === "EN" ? "en" : "th"} />{c.ui.switchLang.label}</a>
          <a className="btn btn-line btn-sm nav-cta" href="#visit" onClick={close}>{c.ui.book}</a>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" className="menu" aria-label={c.ui.mainNav}>
          <div className="wrap">
            {c.nav.map((n, i) => (
              <a key={n.href} href={n.href} onClick={close} style={{ animationDelay: `${0.04 * i}s` }}>
                <span className="serif" style={{ fontSize: 15, color: "var(--red)" }}>{String(i + 1).padStart(2, "0")}</span>
                {n.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
