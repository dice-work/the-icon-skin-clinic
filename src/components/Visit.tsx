import { site } from "@/lib/site";
import { Chat, Facebook, Line, Messenger, Phone, Pin } from "./icons";

const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=18&output=embed`;

export function Visit() {
  return (
    <section id="visit" className="wrap" style={{ paddingBlock: "var(--sec-y) 120px" }}>
      <div className="rv" style={{ textAlign: "center" }}>
        <p className="eyebrow">Visit the clinic</p>
        <h2 style={{ margin: "24px auto 0", maxWidth: 900, fontWeight: 300, fontSize: "clamp(36px, 4.6vw, 68px)", lineHeight: 1.35 }}>
          <span className="serif accent" style={{ whiteSpace: "nowrap" }}>ที่เดียวจบ</span> <span style={{ whiteSpace: "nowrap" }}>ครบทุกความสวย</span>
        </h2>
      </div>

      <div className="visit-card rv">
        <ul className="visit-info">
          <li>
            <span className="vi-icon"><Phone size={22} /></span>
            <span>
              <span className="vi-t">โทร</span>
              <a className="vi-d" href={`tel:${site.telephoneHref}`}>{site.telephone}</a>
            </span>
          </li>
          <li>
            <span className="vi-icon"><Chat /></span>
            <span>
              <span className="vi-t">แชท</span>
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
              <span className="vi-t">{site.address.street}</span>
              <span className="vi-d">เปิดทุกวัน 11.30 – 20.00 น.</span>
            </span>
          </li>
        </ul>
        <div className="visit-map">
          <iframe title={`แผนที่ ${site.name}`} src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
    </section>
  );
}
