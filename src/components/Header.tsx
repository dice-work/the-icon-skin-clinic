"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { nav } from "@/lib/content";
import { site } from "@/lib/site";
import { Logo } from "./Logo";
import { FacebookIcon, InstagramIcon, LineIcon, PhoneIcon } from "./icons";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/40 bg-white/70 backdrop-blur-xl shadow-[0_8px_30px_-18px_rgba(3,1,144,0.35)]"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-4 md:h-[84px]">
        <Link href="#home" aria-label={site.name} onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label="เมนูหลัก" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {nav.map((item, i) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`group relative text-[15px] transition-colors hover:text-brand ${
                    i === 0 ? "font-medium text-brand" : "text-ink"
                  }`}
                >
                  {item.label}
                  <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 rounded-full bg-gradient-to-r from-brand to-accent transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${site.telephoneHref}`}
            className="btn-lux hidden items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-cream shadow-md shadow-brand/25 transition-transform hover:-translate-y-0.5 md:inline-flex"
          >
            <PhoneIcon className="size-4" />
            นัดหมาย
          </a>

          <button
            type="button"
            aria-label={open ? "ปิดเมนู" : "เปิดเมนู"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-lg text-brand lg:hidden"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="เมนูมือถือ" className="border-t border-white/40 bg-white/90 backdrop-blur-xl lg:hidden">
          <ul className="container-x flex flex-col py-2">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-[15px] text-ink hover:text-brand"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="flex items-center gap-3 py-3">
              <SocialLink href={site.social.instagram} label="Instagram">
                <InstagramIcon className="size-5" />
              </SocialLink>
              <SocialLink href={site.social.line} label="LINE">
                <LineIcon className="size-5" />
              </SocialLink>
              <SocialLink href={site.social.facebook} label="Facebook">
                <FacebookIcon className="size-5" />
              </SocialLink>
              <a
                href={`tel:${site.telephoneHref}`}
                className="ml-auto inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-medium text-cream"
              >
                <PhoneIcon className="size-4" />
                {site.telephone}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid size-9 place-items-center rounded-full text-brand ring-1 ring-brand/15 transition-colors hover:bg-brand hover:text-cream"
    >
      {children}
    </a>
  );
}
