import Image from "next/image";
import { hero } from "@/lib/content";
import { site } from "@/lib/site";
import { Arrow, Spark } from "./icons";

export function Hero() {
  return (
    <section id="top" className="wrap hero">
      <div className="hero-copy">
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span className="rule" style={{ animationDelay: ".3s" }} />
          <span className="eyebrow fade" style={{ animationDelay: ".4s" }}>{hero.eyebrow}</span>
        </div>

        <h1 className="serif">
          <span className="ln"><span style={{ animationDelay: ".35s" }}>The art of</span></span>
          <span className="ln"><span className="accent" style={{ animationDelay: ".5s" }}>ageless</span></span>
          <span className="ln"><span style={{ animationDelay: ".65s" }}>radiance.</span></span>
        </h1>

        <p className="fade" style={{ margin: "32px 0 0", fontSize: "clamp(22px, 2.2vw, 30px)", fontWeight: 300, lineHeight: 1.5, animationDelay: ".9s" }}>
          {site.slogan}
        </p>
        <p className="fade" style={{ margin: "12px 0 0", maxWidth: 440, fontSize: 16, fontWeight: 300, lineHeight: 1.8, color: "var(--muted)", animationDelay: "1s" }}>
          {site.tagline} — ดูแลผิว สิว ฝ้า กระ ริ้วรอย ยกกระชับ และปรับรูปหน้า โดยทีมแพทย์
        </p>

        <a className="btn btn-dark fade" href="#visit" style={{ marginTop: 40, animationDelay: "1.15s" }}>ปรึกษาฟรี <Arrow /></a>
      </div>

      <div className="hero-media">
        <div className="arch">
          <Image src={hero.portrait.src} alt={hero.portrait.alt} width={hero.portrait.width} height={hero.portrait.height} priority quality={90} sizes="(max-width: 720px) 100vw, 560px" />
        </div>
        <div aria-hidden="true" className="arch-line fade" />
        <div aria-hidden="true" className="seal fade">
          <svg className="spin" width="120" height="120" viewBox="0 0 120 120">
            <defs><path id="sealPath" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
            <text fill="currentColor" style={{ fontSize: 10.5, letterSpacing: 3.1 }}>
              <textPath href="#sealPath">THE ICON · SKIN CLINIC · UDONTHANI ·</textPath>
            </text>
          </svg>
          <Spark />
        </div>
        <div className="hero-card fade">
          <div className="glass float">
            <p className="label" style={{ margin: 0, color: "var(--gold-text)" }}>{hero.card.tag}</p>
            <p className="serif" style={{ margin: "6px 0 0", fontSize: 24, lineHeight: 1.1 }}>{hero.card.title}</p>
            <p style={{ margin: "4px 0 0", fontSize: 13, fontWeight: 300, color: "var(--muted)" }}>{hero.card.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
