import { C } from "@/components/clay/color";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const font = "var(--font-mcm)";

export function ConfirmDeleteModal({
  boardName,
  onConfirm,
  onCancel,
}: {
  boardName: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function handleCancel() {
    setVisible(false);
    setTimeout(onCancel, 180);
  }
  function handleConfirm() {
    setVisible(false);
    setTimeout(onConfirm, 180);
  }

  return createPortal(
    <div
      onClick={handleCancel}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 300,
        background: `rgba(44,36,22,${visible ? 0.48 : 0})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        backdropFilter: visible ? "blur(2px)" : "none",
        transition: "background 0.18s ease, backdrop-filter 0.18s ease",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: 400,
          background: C.white,
          borderRadius: 8,
          border: `1px solid rgba(44,36,22,0.10)`,
          boxShadow:
            "0 24px 80px rgba(44,36,22,0.24), 0 8px 24px rgba(44,36,22,0.12)",
          overflow: "hidden",
          transform: visible
            ? "translateY(0) scale(1)"
            : "translateY(16px) scale(0.97)",
          opacity: visible ? 1 : 0,
          transition: "transform 0.18s ease, opacity 0.18s ease",
        }}
      >
        {/* Top accent bar */}
        <div
          style={{
            height: 4,
            background: `linear-gradient(90deg, ${C.coral}, #f0a8a6)`,
          }}
        />

        <div style={{ padding: "24px 24px 20px" }}>
          {/* Icon + title */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 14,
              marginBottom: 14,
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 6,
                flexShrink: 0,
                background: "#fff5f5",
                border: `1.5px solid ${C.coralLight}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
              }}
            >
              🗑️
            </div>
            <div>
              <div
                style={{
                  fontFamily: font,
                  fontWeight: 800,
                  fontSize: 15,
                  color: C.ink,
                  letterSpacing: 0.2,
                  marginBottom: 6,
                }}
              >
                Xóa board?
              </div>
              <div
                style={{
                  fontFamily: font,
                  fontWeight: 400,
                  fontSize: 13,
                  color: C.inkLight,
                  lineHeight: 1.55,
                }}
              >
                Board{" "}
                <span style={{ fontWeight: 700, color: C.ink }}>boardName</span>{" "}
                sẽ bị xóa vĩnh viễn. Hành động này{" "}
                <span style={{ fontWeight: 700, color: C.coral }}>
                  không thể hoàn tác
                </span>
                .
              </div>
            </div>
          </div>

          {/* Warning box */}
          <div
            style={{
              background: "#fff5f5",
              border: `1px solid ${C.coralLight}`,
              borderRadius: 5,
              padding: "9px 12px",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span style={{ fontSize: 13 }}>⚠️</span>
            <span
              style={{
                fontFamily: font,
                fontWeight: 500,
                fontSize: 12,
                color: "#b94040",
                lineHeight: 1.4,
              }}
            >
              Toàn bộ nội dung, ghi chú và lịch sử chỉnh sửa sẽ mất.
            </span>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            padding: "0 24px 20px",
            display: "flex",
            justifyContent: "flex-end",
            gap: 8,
          }}
        >
          <button
            onClick={handleCancel}
            style={{
              padding: "8px 18px",
              borderRadius: 4,
              cursor: "pointer",
              border: `1.5px solid rgba(44,36,22,0.16)`,
              background: C.white,
              fontFamily: font,
              fontWeight: 700,
              fontSize: 12,
              color: C.inkMid,
              letterSpacing: 0.6,
              textTransform: "uppercase",
              transition: "all 0.14s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = C.bgLight;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = C.white;
            }}
          >
            Hủy
          </button>
          <button
            onClick={handleConfirm}
            style={{
              padding: "8px 18px",
              borderRadius: 4,
              cursor: "pointer",
              border: "none",
              background: C.coral,
              fontFamily: font,
              fontWeight: 700,
              fontSize: 12,
              color: "#fff",
              letterSpacing: 0.6,
              textTransform: "uppercase",
              boxShadow: "0 3px 10px rgba(229,122,119,0.40)",
              transition: "all 0.14s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#c95956";
              (e.currentTarget as HTMLElement).style.boxShadow =
                "0 5px 16px rgba(229,122,119,0.50)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = C.coral;
              (e.currentTarget as HTMLElement).style.boxShadow =
                "0 3px 10px rgba(229,122,119,0.40)";
            }}
          >
            Xóa board
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
