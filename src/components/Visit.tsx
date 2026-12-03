import type { Dict, Locale } from "@/lib/content";
import { site } from "@/lib/site";
import { Chat, Facebook, Line, Messenger, Phone, Pin } from "./icons";

export function Visit({ c, lang }: { c: Dict; lang: Locale }) {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=18&hl=${lang}&output=embed`;
  return (
    <section id="visit" className="wrap" style={{ paddingBlock: "var(--sec-y) 120px" }}>
      <div className="rv" style={{ textAlign: "center" }}>
        <p className="eyebrow">{c.heads.visit}</p>
        <h2 style={{ margin: "24px auto 0", maxWidth: 900, fontWeight: 300, fontSize: "clamp(36px, 4.6vw, 68px)", lineHeight: 1.35 }}>
          <span className="serif accent" style={{ whiteSpace: "nowrap" }}>{c.visit.accent}</span> <span style={{ whiteSpace: lang === "th" ? "nowrap" : undefined }}>{c.visit.rest}</span>
        </h2>
      </div>

      <div className="visit-card rv">
        <ul className="visit-info">
          <li>
            <span className="vi-icon"><Phone size={22} /></span>
            <span>
              <span className="vi-t">{c.ui.call}</span>
              <a className="vi-d" href={`tel:${site.telephoneHref}`}>{site.telephone}</a>
            </span>
          </li>
          <li>
            <span className="vi-icon"><Chat /></span>
            <span>
              <span className="vi-t">{c.ui.chat}</span>
              <span className="vi-d vi-links">
                <a href={site.social.line} target="_blank" rel="noopener noreferrer" aria-label="LINE"><Line size={20} /></a>
                <a href={site.social.messenger} target="_blank" rel="noopener noreferrer" aria-label="Messenger"><Messenger size={20} /></a>
                <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label={`Facebook: ${site.social.facebookName}`}><Facebook size={18} /></a>
              </span>
            </span>
          </li>
          <li>
            <span className="vi-icon"><Pin size={22} /></span>
            <span>
              <span className="vi-t">{c.address}</span>
              <span className="vi-d">{c.visit.hours}</span>
            </span>
          </li>
        </ul>
        <div className="visit-map">
          <iframe title={`${c.ui.map} ${site.name}`} src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
    </section>
  );
}
