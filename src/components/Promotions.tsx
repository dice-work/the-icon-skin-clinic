import type { Dict } from "@/lib/content";
import { Arrow } from "./icons";

export function Promotions({ c }: { c: Dict }) {
  const promotions = c.promotions;
  return (
    <section id="promotions" className="wrap" style={{ paddingBlock: "var(--sec-y)" }}>
      <div className="sec-head rv">
        <div>
          <p className="eyebrow">{c.heads.promotions.eyebrow}</p>
          <h2 className="serif h2">{c.heads.promotions.title} <span className="accent">{c.heads.promotions.em}</span></h2>
        </div>
        <p className="lede">{promotions.intro}</p>
      </div>

      <div className="cards rv">
        {promotions.cards.map((p, i) => (
          <a key={p.title} className="promo" href="#visit">
            <span className="label" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: "var(--red)" }}>{p.tag}</span>
              <span className="serif" style={{ fontSize: 17, fontWeight: 500, letterSpacing: ".08em" }}>{String(i + 1).padStart(2, "0")}</span>
            </span>
            <span className="serif" style={{ display: "block", marginTop: 48, fontSize: 40, fontWeight: 300, lineHeight: 1.05 }}>{p.title}</span>
            <span className="muted" style={{ display: "block", marginTop: 12, fontSize: 16, fontWeight: 300, lineHeight: 1.7 }}>{p.note}</span>
            <span style={{ flex: "1 1 auto" }} />
            <span className="ph" style={{ marginTop: 32 }} />
            <span style={{ marginTop: 22, display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 12 }}>
              <span>
                <span className="muted label" style={{ display: "block" }}>{p.price ? c.ui.priceFrom : c.ui.price}</span>
                <span className="serif" style={{ display: "block", marginTop: 4, fontSize: 34, fontWeight: 400, lineHeight: 1 }}>{p.price || c.ui.askPrice}</span>
              </span>
              <Arrow className="go" size={26} strokeWidth={1.2} />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
