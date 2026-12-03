import type { Dict } from "@/lib/content";
import { Arrow } from "./icons";

export function Journal({ c }: { c: Dict }) {
  const [feat, ...posts] = c.journal.posts;

  return (
    <section id="journal" className="wrap" style={{ paddingTop: "var(--sec-y)" }}>
      <div className="sec-head rv">
        <div>
          <p className="eyebrow">{c.heads.journal.eyebrow}</p>
          <h2 className="serif h2">{c.heads.journal.title} <span className="accent">{c.heads.journal.em}</span></h2>
        </div>
        <a className="btn btn-line" href="#journal" style={{ minHeight: 48, padding: "0 26px", fontSize: 14, gap: 12 }}>
          {c.ui.allArticles} <Arrow size={16} />
        </a>
      </div>

      <div style={{ marginTop: 64, display: "flex", flexWrap: "wrap", gap: 64, alignItems: "stretch" }}>
        <a className="feat rv" href="#journal">
          <div aria-hidden="true" className="orb2" style={{ position: "absolute", width: "85%", aspectRatio: 1, right: "-20%", top: "-25%", borderRadius: "50%", background: "radial-gradient(circle, rgba(226,140,155,.55), rgba(226,140,155,0) 68%)", filter: "blur(8px)" }} />
          <div aria-hidden="true" className="orb" style={{ position: "absolute", width: "55%", aspectRatio: 1, left: "-18%", bottom: "-20%", borderRadius: "50%", background: "radial-gradient(circle, rgba(220,224,232,.35), rgba(220,224,232,0) 70%)" }} />
          <span className="label" style={{ position: "relative", display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "var(--gold)" }}>{feat.tag}</span>
            <span>{c.ui.featured}</span>
          </span>
          <span style={{ position: "relative", display: "block" }}>
            <span className="serif num-xl" style={{ display: "block", color: "rgba(246,242,234,.18)" }}>01</span>
            <span style={{ display: "block", marginTop: 20, fontSize: "clamp(28px, 3vw, 42px)", fontWeight: 300, lineHeight: 1.35 }}>
              <span className="u">{feat.title}</span>
            </span>
            <span style={{ display: "block", marginTop: 16, maxWidth: 460, fontSize: 16, fontWeight: 300, lineHeight: 1.8, color: "rgba(246,242,234,.72)" }}>{feat.desc}</span>
            <span className="link-gold" style={{ marginTop: 28, display: "inline-flex", alignItems: "center", gap: 12, fontSize: 14, letterSpacing: ".06em" }}>
              {c.ui.readOn} <Arrow size={16} />
            </span>
          </span>
        </a>

        <div className="rv" style={{ flex: "1 1 440px", minWidth: 0, borderTop: "1px solid var(--line)" }}>
          {posts.map((t, i) => (
            <a key={t.title} className="post" href="#journal">
              <span className="serif num" style={{ fontSize: 21, fontWeight: 500, letterSpacing: ".06em" }}>{String(i + 2).padStart(2, "0")}</span>
              <span style={{ display: "block", minWidth: 0 }}>
                <span className="label" style={{ display: "block", color: "var(--gold-text)" }}>{t.tag}</span>
                <span className="post-t" style={{ display: "block", marginTop: 10, fontSize: 24, fontWeight: 400, lineHeight: 1.45 }}><span className="u">{t.title}</span></span>
                <span style={{ display: "block", marginTop: 8, fontSize: 15, fontWeight: 300, lineHeight: 1.75, color: "var(--muted)" }}>{t.desc}</span>
              </span>
              <Arrow className="go" size={26} strokeWidth={1.2} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
