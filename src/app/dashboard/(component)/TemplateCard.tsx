import { Sparkles, Plus } from "lucide-react";
import { C } from "@/components/clay/color";
import { useState } from "react";

const font = "var(--font-mcm)";
const smooth = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";

const templates = [
  { name: "Board trống", blank: true, color: C.white, emoji: null },
  { name: "AI Playground", blank: false, color: "#e8f0ec", emoji: "🤖" },
  { name: "Hồi cố 4L", blank: false, color: "#f5e0d4", emoji: "✨" },
  { name: "Sơ đồ luồng", blank: false, color: "#dce8ec", emoji: "📊" },
  {
    name: "Trích xuất việc cần làm",
    blank: false,
    color: "#f5ecda",
    emoji: "✅",
  },
  { name: "Lộ trình", blank: false, color: "#f0dce0", emoji: "🗺️" },
  { name: "Kho mẫu →", blank: false, color: "#e8e0d8", emoji: "🌐" },
];

export function TemplateCard({
  tpl,
  onClick,
}: {
  tpl: (typeof templates)[0];
  onClick: () => void;
}) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        border: `1.5px solid rgba(44,36,22,${hov ? "0.16" : "0.09"})`,
        cursor: "pointer",
        background: "transparent",
        padding: 0,
        textAlign: "left",
        transform: hov ? "translateY(-3px)" : "none",
        transition: `all 0.18s ${smooth}`,
        borderRadius: 6,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          aspectRatio: "4/3",
          background: hov
            ? `color-mix(in srgb, ${tpl.color} 90%, ${C.terra} 10%)`
            : tpl.color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 26,
          transition: `background 0.2s ease`,
          borderBottom: `1px solid rgba(44,36,22,0.07)`,
        }}
      >
        {tpl.blank ? (
          <Plus style={{ width: 22, height: 22, color: C.muted }} />
        ) : (
          tpl.emoji
        )}
      </div>
      <div
        style={{
          padding: "8px 10px",
          background: C.white,
          fontFamily: font,
          fontWeight: 600,
          fontSize: 11,
          color: C.inkMid,
          letterSpacing: 0.2,
          display: "flex",
          alignItems: "center",
          gap: 4,
        }}
      >
        {!tpl.blank && (
          <Sparkles
            style={{ width: 10, height: 10, color: C.terra, flexShrink: 0 }}
          />
        )}
        <span
          style={{
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {tpl.name}
        </span>
      </div>
    </button>
  );
}
