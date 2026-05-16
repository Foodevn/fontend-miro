import type { ReactNode } from "react";
import { Check, Info, XCircle } from "lucide-react";
import { C } from "@/components/clay/color";

const font = "var(--font-mcm)";
const smooth = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";

type FloatingToastProps = {
  show: boolean;
  message: string;
  icon?: ReactNode;
  accentColor?: string;
  tone?: "success" | "error" | "info";
};

export function FloatingToast({
  show,
  message,
  icon,
  accentColor,
  tone = "success",
}: FloatingToastProps) {
  const toneMeta = {
    success: {
      accentColor: accentColor ?? C.olive,
      icon: <Check style={{ width: 12, height: 12, color: "#fff" }} />,
    },
    error: {
      accentColor: accentColor ?? C.coral,
      icon: <XCircle style={{ width: 12, height: 12, color: "#fff" }} />,
    },
    info: {
      accentColor: accentColor ?? C.steel,
      icon: <Info style={{ width: 12, height: 12, color: "#fff" }} />,
    },
  } as const;

  const meta = toneMeta[tone];

  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        left: "50%",
        transform: `translateX(-50%) translateY(${show ? 0 : 72}px)`,
        background: C.ink,
        color: C.white,
        borderRadius: 4,
        padding: "11px 22px",
        display: "flex",
        alignItems: "center",
        gap: 8,
        fontFamily: font,
        fontWeight: 700,
        fontSize: 13,
        letterSpacing: 0.3,
        boxShadow: "0 8px 24px rgba(44,36,22,0.24)",
        transition: `all 0.32s ${smooth}`,
        zIndex: 999,
        opacity: show ? 1 : 0,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: 20,
          height: 20,
          borderRadius: 2,
          background: meta.accentColor,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {icon ?? meta.icon}
      </div>
      {message}
    </div>
  );
}
