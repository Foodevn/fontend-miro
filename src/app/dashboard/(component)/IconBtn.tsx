import { useState } from "react";
import { C } from "@/components/clay/color";

const smooth = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";

/* ─── Icon Button (header) ───────────────────────────────────────────────── */
export function IconBtn({
  children,
  title,
  onClick,
}: {
  children: React.ReactNode;
  title?: string;
  onClick?: () => void;
}) {
  const [hov, setHov] = useState(false);
  return (
    <button
      title={title}
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        width: 36,
        height: 36,
        borderRadius: 3,
        border: `1px solid ${hov ? "rgba(44,36,22,0.14)" : "transparent"}`,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: hov ? C.bgLight : "transparent",
        color: hov ? C.terra : C.muted,
        transition: `all 0.15s ${smooth}`,
      }}
    >
      {children}
    </button>
  );
}
