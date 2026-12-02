import { footer } from "@/lib/content";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--line)" }}>
      <div className="wrap" style={{ paddingBlock: 28, display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12, fontSize: 12, letterSpacing: ".08em", color: "var(--muted)" }}>
        <span>{footer.copyright}</span>
        <span>{site.address.street} · {site.telephone}</span>
      </div>
    </footer>
  );
}
