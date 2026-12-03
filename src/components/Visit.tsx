import { site } from "@/lib/site";

export function Visit() {
  return (
    <section id="visit" className="wrap" style={{ paddingBlock: "var(--sec-y) 120px", textAlign: "center" }}>
      <div className="rv">
        <p className="eyebrow">Visit the clinic</p>
        <h2 style={{ margin: "24px auto 0", maxWidth: 900, fontWeight: 300, fontSize: "clamp(36px, 4.6vw, 68px)", lineHeight: 1.35 }}>
          ครบทุกความสวย <span className="serif accent" style={{ whiteSpace: "nowrap" }}>ที่เดียวจบ</span>
        </h2>
        <p style={{ margin: "24px auto 0", maxWidth: 520, fontSize: 16, fontWeight: 300, lineHeight: 1.8, color: "var(--muted)" }}>
          {site.address.street} · <span style={{ whiteSpace: "nowrap" }}>เปิดทุกวัน 11.30 – 20.00 น.</span>
        </p>
        <div className="contact-btns">
          <a className="btn btn-dark" href={`tel:${site.telephoneHref}`}>โทร {site.telephone}</a>
          <a className="btn btn-line" href={site.social.line} target="_blank" rel="noopener noreferrer">LINE</a>
          <a className="btn btn-line" href={site.social.messenger} target="_blank" rel="noopener noreferrer">Messenger</a>
          <a className="btn btn-line" href={site.social.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
        </div>
      </div>
    </section>
  );
}
