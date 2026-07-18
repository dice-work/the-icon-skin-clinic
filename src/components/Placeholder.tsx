/**
 * Branded placeholder shown wherever a real photo hasn't been added yet.
 * Pure inline SVG/CSS — no network request, renders on the server.
 */
export function Placeholder({ label }: { label?: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-brand-50 via-lavender to-white text-brand">
      <svg
        width="34"
        height="34"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="opacity-70"
      >
        <path
          d="M12 2.5l2.2 5.1 5.55.46-4.22 3.64 1.28 5.42L12 19.9l-4.81 2.62 1.28-5.42-4.22-3.64 5.55-.46L12 2.5z"
          fill="currentColor"
          opacity="0.35"
        />
        <path
          d="M5 8.5h6M5 12h9M5 15.5h5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0"
        />
      </svg>
      {label ? (
        <span className="max-w-[80%] text-center text-xs font-medium leading-snug opacity-70">
          {label}
        </span>
      ) : null}
    </div>
  );
}
