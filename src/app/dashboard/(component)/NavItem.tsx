import { useState } from "react";
import { C } from "@/components/clay/color";

const font = "var(--font-mcm)";
const smooth = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";
/* ─── Sidebar NavItem ────────────────────────────────────────────────────── */
export function NavItem({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        gap: 11,
        padding: "9px 14px",
        border: "none",
        borderRadius: 3,
        cursor: "pointer",
        background: active
          ? C.terra
          : hov
            ? "rgba(232,213,192,0.12)"
            : "transparent",
        color: active ? "#fff" : hov ? C.sidebarText : C.sidebarMuted,
        fontFamily: font,
        fontWeight: active ? 700 : 500,
        fontSize: 13,
        letterSpacing: 0.4,
        transition: `all 0.15s ${smooth}`,
        textAlign: "left",
      }}
    >
      <span style={{ opacity: active ? 1 : 0.75 }}>{icon}</span>
      {label}
    </button>
  );
}
