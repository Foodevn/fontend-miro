import { C } from "@/components/clay/color";

/* ─── Decorative atom ────────────────────────────────────────────────────── */
export function AtomDecor({ style }: { style?: React.CSSProperties }) {
  return (
    <svg
      width="180"
      height="180"
      viewBox="0 0 180 180"
      fill="none"
      style={style}
    >
      <g transform="translate(90,90)">
        {Array.from({ length: 14 }).map((_, i) => (
          <line
            key={i}
            x1="0"
            y1="0"
            x2={Math.cos((i * Math.PI) / 7) * 80}
            y2={Math.sin((i * Math.PI) / 7) * 80}
            stroke={C.terra}
            strokeWidth={i % 2 === 0 ? 1.8 : 0.9}
          />
        ))}
        <circle cx="0" cy="0" r="10" fill={C.terra} />
        <circle
          cx="0"
          cy="0"
          r="36"
          fill="none"
          stroke={C.terra}
          strokeWidth="1.2"
        />
        <circle
          cx="0"
          cy="0"
          r="72"
          fill="none"
          stroke={C.terra}
          strokeWidth="0.6"
        />
      </g>
    </svg>
  );
}
