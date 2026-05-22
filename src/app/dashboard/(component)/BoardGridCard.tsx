import { useState } from "react";
import { C } from "@/components/clay/color";
import { shadows } from "@/components/clay/ClayElements";

const smooth = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";
const font = "var(--font-mcm)";

export type Board = {
  name: string;
  emoji: string;
  modifier: string;
  date: string;
  owner: string;
  color: string;
};

export function BoardGridCard({
  board,
  onClick,
}: {
  board: Board;
  onClick: () => void;
}) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: C.white,
        borderRadius: 6,
        border: `1px solid rgba(44,36,22,${hov ? "0.14" : "0.08"})`,
        boxShadow: hov ? shadows.cardHover : shadows.card,
        transform: hov ? "translateY(-3px)" : "none",
        transition: `all 0.22s ${smooth}`,
        cursor: "pointer",
        overflow: "hidden",
      }}
    >
      <div
        style={{ height: 110, background: board.color, position: "relative" }}
      >
        <span
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            fontSize: 32,
            opacity: 0.6,
          }}
        >
          {board.emoji}
        </span>
      </div>
      <div
        style={{
          padding: "12px 14px",
          borderTop: `1px solid rgba(44,36,22,0.06)`,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontWeight: 700,
            fontSize: 13,
            color: C.ink,
            marginBottom: 3,
          }}
        >
          {board.name}
        </div>
        <div
          style={{
            fontFamily: font,
            fontWeight: 400,
            fontSize: 11,
            color: C.muted,
            letterSpacing: 0.2,
          }}
        >
          {board.date} · {board.owner}
        </div>
      </div>
    </div>
  );
}
