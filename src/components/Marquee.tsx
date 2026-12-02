import { marquee } from "@/lib/content";

export function Marquee() {
  // list is doubled so the -50% loop is seamless
  return (
    <div aria-hidden="true" className="on-dark marquee">
      <div className="track">
        {[...marquee, ...marquee].map((m, i) => (
          <span key={i}>{m}<span className="diamond" /></span>
        ))}
      </div>
    </div>
  );
}
