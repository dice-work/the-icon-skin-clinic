import Image from "next/image";
import { footer, nav } from "@/lib/content";
import { site } from "@/lib/site";
import { FacebookIcon, InstagramIcon, LineIcon } from "./icons";

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-gradient-to-br from-brand via-brand-700 to-[#06044d] text-cream">
      <span aria-hidden className="animate-[float_12s_ease-in-out_infinite] absolute -left-10 -top-10 size-40 rounded-full bg-accent/20 blur-3xl" />
      <span aria-hidden className="animate-[float_16s_ease-in-out_infinite] absolute -bottom-16 right-0 size-56 rounded-full bg-brand-400/30 blur-3xl" />

      <div className="container-x relative pb-10 pt-5">
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="flex flex-col items-center">
            <p className="mt-3 text-xs tracking-[0.3em] text-cream/70">
              THE ICON CLINIC · UDONTHANI
            </p>
            <p className="mt-1 text-sm text-champagne">{site.slogan}</p>
          </div>

          <nav aria-label="ลิงก์ท้ายหน้า">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-cream/80">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition-colors hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            {[
              { href: site.social.facebook, label: "Facebook", icon: <FacebookIcon className="size-5" /> },
              { href: site.social.line, label: "LINE", icon: <LineIcon className="size-5" /> },
              { href: site.social.instagram, label: "Instagram", icon: <InstagramIcon className="size-5" /> },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid size-10 place-items-center rounded-full bg-white/10 ring-1 ring-white/20 transition-colors hover:bg-white hover:text-brand"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-center text-xs text-cream/70">
          {footer.copyright}
        </div>
      </div>
    </footer>
  );
}
