import { Star, MoreVertical } from "lucide-react";
import { useState } from "react";

import { shadows } from "@/components/clay/ClayElements";
import { C } from "@/components/clay/color";

const font = "var(--font-mcm)";
const smooth = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";

const boards = [
  {
    name: "Chưa đặt tên",
    emoji: "▪",
    modifier: "Hoàng Phúc",
    date: "Hôm nay",
    owner: "Hoàng Phúc",
    color: C.mustard,
  },
  {
    name: "AI Playground",
    emoji: "⬡",
    modifier: "Hoàng Phúc",
    date: "Hôm nay",
    owner: "Hoàng Phúc",
    color: C.olive,
  },
  {
    name: "Sprint Roadmap Q2",
    emoji: "◉",
    modifier: "Alice",
    date: "Hôm qua",
    owner: "Alice",
    color: C.steel,
  },
  {
    name: "UX Research Notes",
    emoji: "◈",
    modifier: "Bob",
    date: "3 ngày trước",
    owner: "Bob",
    color: C.coral,
  },
];

export function BoardRow({
  board,
  onClick,
}: {
  board: (typeof boards)[0];
  onClick: () => void;
}) {
  const [hov, setHov] = useState(false);
  const [starred, setStarred] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        background: hov ? C.bgLight : C.white,
        borderRadius: 4,
        padding: "13px 18px",
        border: `1px solid rgba(44,36,22,${hov ? "0.12" : "0.07"})`,
        boxShadow: hov ? shadows.cardHover : shadows.card,
        transform: hov ? "translateY(-1px)" : "none",
        transition: `all 0.18s ${smooth}`,
        cursor: "pointer",
      }}
    >
      {/* Color dot */}
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 4,
          flexShrink: 0,
          background: board.color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 18,
          color: C.white,
          border: `1px solid rgba(44,36,22,0.10)`,
        }}
      >
        {board.emoji}
      </div>

      {/* Name */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontFamily: font,
            fontWeight: 700,
            fontSize: 14,
            color: C.ink,
            marginBottom: 2,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {board.name}
        </div>
        <div
          style={{
            fontFamily: font,
            fontWeight: 400,
            fontSize: 12,
            color: C.muted,
            letterSpacing: 0.2,
          }}
        >
          Chỉnh bởi {board.modifier} · {board.date}
        </div>
      </div>

      {/* Owner */}
      <div
        style={{ display: "flex", alignItems: "center", gap: 7, minWidth: 110 }}
        className="col-owner"
      >
        <div
          style={{
            width: 26,
            height: 26,
            borderRadius: "50%",
            background: C.terra,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: font,
            fontWeight: 700,
            fontSize: 11,
            color: "#fff",
          }}
        >
          {board.owner[0]}
        </div>
        <span
          style={{
            fontFamily: font,
            fontWeight: 500,
            fontSize: 13,
            color: C.inkLight,
          }}
        >
          {board.owner}
        </span>
      </div>

      {/* Actions */}
      <div
        style={{ display: "flex", gap: 4 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setStarred(!starred)}
          style={{
            width: 30,
            height: 30,
            borderRadius: 3,
            border: "none",
            cursor: "pointer",
            background: starred ? "#fef3e2" : "transparent",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: `all 0.15s ${smooth}`,
          }}
        >
          <Star
            style={{
              width: 14,
              height: 14,
              color: starred ? C.mustard : C.muted,
              fill: starred ? C.mustard : "none",
            }}
          />
        </button>
        <button
          style={{
            width: 30,
            height: 30,
            borderRadius: 3,
            border: "none",
            cursor: "pointer",
            background: "transparent",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <MoreVertical style={{ width: 14, height: 14, color: C.muted }} />
        </button>
      </div>
    </div>
  );
}
