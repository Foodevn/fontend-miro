import { C } from "@/components/clay/color";
import { useState } from "react";

const font = "var(--font-mcm)";

export function BoardMenu({
  onEdit,
  onDelete,
  onClose,
}: {
  onEdit: () => void;
  onDelete: () => void;
  onClose: () => void;
}) {
  return (
    <>
      {/* backdrop */}
      <div
        style={{ position: "fixed", inset: 0, zIndex: 39 }}
        onClick={onClose}
      />
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 38,
          zIndex: 40,
          background: C.white,
          border: `1px solid rgba(44,36,22,0.09)`,
          borderRadius: 6,
          boxShadow:
            "0 10px 36px rgba(44,36,22,0.16), 0 3px 10px rgba(44,36,22,0.08)",
          overflow: "hidden",
          minWidth: 170,
          animation: "menuIn 0.14s cubic-bezier(0.25,0.46,0.45,0.94)",
        }}
      >
        <MenuBtn icon="✏️" label="Đổi tên" onClick={onEdit} />
        {/* <MenuBtn icon="📋" label="Nhân bản" onClick={onClose} />
        <MenuBtn icon="🔗" label="Sao chép liên kết" onClick={onClose} /> */}
        <div
          style={{
            height: 1,
            background: "rgba(44,36,22,0.07)",
            margin: "3px 0",
          }}
        />
        <MenuBtn icon="🗑️" label="Xóa board" onClick={onDelete} danger />
      </div>
      <style>{`
        @keyframes menuIn {
          from { opacity: 0; transform: translateY(-6px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0)   scale(1);    }
        }
      `}</style>
    </>
  );
}

function MenuBtn({
  icon,
  label,
  onClick,
  danger,
}: {
  icon: string;
  label: string;
  onClick: () => void;
  danger?: boolean;
}) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 9,
        width: "100%",
        padding: "8px 14px",
        border: "none",
        cursor: "pointer",
        textAlign: "left",
        background: hov ? (danger ? "#fff5f5" : C.bgLight) : "transparent",
        color: hov ? (danger ? C.coral : C.ink) : danger ? C.coral : C.inkMid,
        fontFamily: font,
        fontWeight: 600,
        fontSize: 12,
        letterSpacing: 0.2,
        transition: "all 0.12s ease",
      }}
    >
      <span style={{ fontSize: 13, lineHeight: 1 }}>{icon}</span>
      {label}
    </button>
  );
}
