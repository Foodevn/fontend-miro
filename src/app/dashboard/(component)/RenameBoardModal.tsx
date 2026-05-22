import { shadows } from "@/components/clay/ClayElements";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { C } from "@/components/clay/color";

const font = "var(--font-mcm)";

export function RenameBoardModal({
  currentName,
  onConfirm,
  onCancel,
}: {
  currentName: string;
  onConfirm: (name: string) => void;
  onCancel: () => void;
}) {
  const [visible, setVisible] = useState(false);
  const [value, setValue] = useState(currentName);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
    setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    }, 180);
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
    const name = value.trim() || currentName;
    setVisible(false);
    setTimeout(() => onConfirm(name), 180);
  }

  return createPortal(
    <div
      onClick={handleCancel}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 300,
        background: `rgba(44,36,22,${visible ? 0.44 : 0})`,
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
          maxWidth: 420,
          background: C.white,
          borderRadius: 8,
          border: `1px solid rgba(44,36,22,0.10)`,
          boxShadow:
            "0 24px 80px rgba(44,36,22,0.22), 0 8px 24px rgba(44,36,22,0.10)",
          overflow: "hidden",
          transform: visible
            ? "translateY(0) scale(1)"
            : "translateY(14px) scale(0.97)",
          opacity: visible ? 1 : 0,
          transition: "transform 0.18s ease, opacity 0.18s ease",
        }}
      >
        {/* Top accent */}
        <div
          style={{
            height: 4,
            background: `linear-gradient(90deg, ${C.terra}, ${C.mustard})`,
          }}
        />

        <div style={{ padding: "22px 22px 8px" }}>
          {/* Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 18,
            }}
          >
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 5,
                flexShrink: 0,
                background: C.mustardLight,
                border: `1.5px solid ${C.mustard}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 16,
              }}
            >
              ✏️
            </div>
            <div>
              <div
                style={{
                  fontFamily: font,
                  fontWeight: 800,
                  fontSize: 15,
                  color: C.ink,
                }}
              >
                Đổi tên board
              </div>
              <div
                style={{
                  fontFamily: font,
                  fontWeight: 400,
                  fontSize: 12,
                  color: C.muted,
                  marginTop: 2,
                }}
              >
                Tên mới sẽ hiển thị với mọi thành viên
              </div>
            </div>
            <button
              onClick={handleCancel}
              style={{
                marginLeft: "auto",
                width: 28,
                height: 28,
                borderRadius: 4,
                border: "none",
                cursor: "pointer",
                background: "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: C.muted,
                flexShrink: 0,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = C.bgLight;
                (e.currentTarget as HTMLElement).style.color = C.terra;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background =
                  "transparent";
                (e.currentTarget as HTMLElement).style.color = C.muted;
              }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M1 1l12 12M13 1L1 13"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {/* Input */}
          <div style={{ marginBottom: 18 }}>
            <label
              style={{
                display: "block",
                marginBottom: 7,
                fontFamily: font,
                fontWeight: 700,
                fontSize: 10,
                color: C.inkMid,
                letterSpacing: 1.4,
                textTransform: "uppercase",
              }}
            >
              Tên board
            </label>
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleConfirm();
              }}
              maxLength={80}
              style={{
                width: "100%",
                padding: "11px 14px",
                background: C.bgLight,
                border: `1.5px solid rgba(44,36,22,0.14)`,
                borderRadius: 4,
                fontFamily: font,
                fontWeight: 600,
                fontSize: 13,
                color: C.ink,
                outline: "none",
                boxShadow: shadows.input,
                transition: "all 0.16s ease",
                boxSizing: "border-box",
              }}
              onFocus={(e) =>
                Object.assign(e.currentTarget.style, {
                  borderColor: C.terra,
                  boxShadow: shadows.inputFocus,
                })
              }
              onBlur={(e) =>
                Object.assign(e.currentTarget.style, {
                  borderColor: "rgba(44,36,22,0.14)",
                  boxShadow: shadows.input,
                })
              }
            />
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                marginTop: 5,
                fontFamily: font,
                fontWeight: 400,
                fontSize: 11,
                color: value.length > 70 ? C.coral : C.muted,
              }}
            >
              {value.length}/80
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            padding: "0 22px 20px",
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
            disabled={!value.trim()}
            style={{
              padding: "8px 18px",
              borderRadius: 4,
              cursor: value.trim() ? "pointer" : "not-allowed",
              border: "none",
              background: value.trim() ? C.terra : "rgba(44,36,22,0.12)",
              fontFamily: font,
              fontWeight: 700,
              fontSize: 12,
              color: value.trim() ? "#fff" : C.muted,
              letterSpacing: 0.6,
              textTransform: "uppercase",
              boxShadow: value.trim() ? shadows.btn : "none",
              transition: "all 0.14s ease",
            }}
            onMouseEnter={(e) => {
              if (value.trim())
                (e.currentTarget as HTMLElement).style.background = C.terraDark;
            }}
            onMouseLeave={(e) => {
              if (value.trim())
                (e.currentTarget as HTMLElement).style.background = C.terra;
            }}
          >
            Lưu tên
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
