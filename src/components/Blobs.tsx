/**
 * Decorative liquid-glass background: soft morphing color blobs.
 * Purely presentational; sits behind content (parent must be relative/isolate).
 */
type Blob = {
  className: string;
  color: string;
  size: number;
  anim: string;
};

const PRESETS: Record<string, Blob[]> = {
  hero: [
    { className: "-left-24 -top-24", color: "#4b47d6", size: 420, anim: "animate-[float_11s_ease-in-out_infinite]" },
    { className: "right-[-6rem] top-10", color: "#c8a15a", size: 320, anim: "animate-[drift_20s_ease-in-out_infinite_alternate]" },
    { className: "left-1/3 bottom-[-8rem]", color: "#b9a7ea", size: 380, anim: "animate-[float_14s_ease-in-out_infinite]" },
  ],
  soft: [
    { className: "-left-20 top-10", color: "#b9a7ea", size: 300, anim: "animate-[float_13s_ease-in-out_infinite]" },
    { className: "right-[-5rem] bottom-0", color: "#c8a15a", size: 260, anim: "animate-[drift_24s_ease-in-out_infinite_alternate]" },
  ],
  brand: [
    { className: "left-[-6rem] bottom-[-4rem]", color: "#4b47d6", size: 340, anim: "animate-[float_12s_ease-in-out_infinite]" },
    { className: "right-[-4rem] top-[-4rem]", color: "#8f8ae6", size: 280, anim: "animate-[float_16s_ease-in-out_infinite]" },
  ],
};

export function Blobs({ preset = "soft" }: { preset?: keyof typeof PRESETS }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {PRESETS[preset].map((b, i) => (
        <span
          key={i}
          className={`blob absolute ${b.className} ${b.anim}`}
          style={{ width: b.size, height: b.size, background: b.color }}
        />
      ))}
    </div>
  );
}
