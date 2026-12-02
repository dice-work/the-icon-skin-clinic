import Image from "next/image";
import { nav } from "@/lib/content";
import { site } from "@/lib/site";

export function Header() {
  return (
    <header className="wrap nav fade">
      <a href="#top" aria-label={`${site.name} — หน้าแรก`} className="focus-gold">
        <Image src="/images/logo/logo.png" alt={site.name} width={1536} height={1024} priority style={{ height: 52, width: "auto" }} />
      </a>
      <nav className="nav-links" aria-label="เมนูหลัก">
        {nav.map((n) => (
          <a key={n.href} href={n.href}>{n.label}</a>
        ))}
      </nav>
      <a className="btn btn-line btn-sm" href="#visit">นัดหมายปรึกษา</a>
    </header>
  );
}
