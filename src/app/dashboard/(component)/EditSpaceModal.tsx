import { useEffect, useRef, useState } from "react";
import { C } from "@/components/clay/color";
import { Edit, X } from "lucide-react";
import { ClayBtn, shadows } from "@/components/clay/ClayElements";
import MemberList from "./MemberList";

const font = "var(--font-mcm)";
const SPACE_COLORS = [C.terra, C.mustard, C.olive, C.steel, C.coral, C.walnut];
const SPACE_ICONS = ["◆", "◉", "▲", "⬡", "◈", "★", "⬤", "▪"];

export function EditSpaceModal({
  spaceId,
  spaceName,
  value,
  color,
  icon,
  onChange,
  onChangeColor,
  onChangeIcon,
  onClose,
  onConfirm,
}: {
  spaceId: string;
  spaceName: string;
  value: string;
  color: string;
  icon: string;
  onChange: (value: string) => void;
  onChangeColor: (value: string) => void;
  onChangeIcon: (value: string) => void;
  onClose: () => void;
  onConfirm: () => void;
}) {
  const [visible, setVisible] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
    setTimeout(() => inputRef.current?.focus(), 120);
  });

  function close() {
    setVisible(false);
    setTimeout(onClose, 180);
  }

  return (
    <div
      onClick={close}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 240,
        background: `rgba(44, 36, 22, ${visible ? 0.48 : 0})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        backdropFilter: visible ? "blur(2px)" : "none",
        transition:
          "background 0.22s cubic-bezier(0.25, 0.46, 0.45, 0.94), backdrop-filter 0.22s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: 460,
          background: C.white,
          borderRadius: 8,
          border: `1px solid rgba(44,36,22,0.10)`,
          boxShadow:
            "0 24px 80px rgba(44,36,22,0.24), 0 8px 24px rgba(44,36,22,0.12)",
          overflow: "hidden",
          transform: visible
            ? "translateY(0) scale(1)"
            : "translateY(20px) scale(0.97)",
          opacity: visible ? 1 : 0,
          transition:
            "transform 0.22s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.22s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 24px 0",
          }}
        >
          <div>
            <h2
              style={{
                margin: 0,
                fontFamily: font,
                fontWeight: 800,
                fontSize: 16,
                color: C.ink,
              }}
            >
              Đổi tên không gian
            </h2>
            <div
              style={{
                marginTop: 4,
                fontFamily: font,
                fontSize: 12,
                color: C.muted,
              }}
            >
              Đang chỉnh sửa: {spaceName}
            </div>
          </div>
          <button
            onClick={close}
            style={{
              width: 30,
              height: 30,
              borderRadius: 4,
              border: "none",
              cursor: "pointer",
              background: "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: C.muted,
            }}
          >
            <X style={{ width: 16, height: 16 }} />
          </button>
        </div>
        <div
          style={{
            height: 1,
            background: "rgba(44,36,22,0.07)",
            margin: "18px 0 0",
          }}
        />
        <div
          style={{
            padding: "22px 24px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div>
            <label
              style={{
                display: "block",
                marginBottom: 8,
                fontFamily: font,
                fontWeight: 700,
                fontSize: 10,
                color: C.inkMid,
                letterSpacing: 1.4,
                textTransform: "uppercase",
              }}
            >
              Tên mới
            </label>
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") onConfirm();
              }}
              style={{
                width: "100%",
                padding: "11px 14px",
                background: C.bgLight,
                border: `1.5px solid rgba(44,36,22,0.14)`,
                borderRadius: 4,
                fontFamily: font,
                fontWeight: 500,
                fontSize: 13,
                color: C.ink,
                outline: "none",
                boxShadow: shadows.input,
                transition: "all 0.18s ease",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}
          >
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: 8,
                  fontFamily: font,
                  fontWeight: 700,
                  fontSize: 10,
                  color: C.inkMid,
                  letterSpacing: 1.4,
                  textTransform: "uppercase",
                }}
              >
                Màu sắc
              </label>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {SPACE_COLORS.map((item) => (
                  <button
                    key={item}
                    onClick={() => onChangeColor(item)}
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      border: "none",
                      cursor: "pointer",
                      background: item,
                      outline:
                        color === item
                          ? `2px solid ${C.ink}`
                          : "2px solid transparent",
                      outlineOffset: 2,
                      boxShadow: color === item ? shadows.badge : "none",
                    }}
                  />
                ))}
              </div>
            </div>

            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: 8,
                  fontFamily: font,
                  fontWeight: 700,
                  fontSize: 10,
                  color: C.inkMid,
                  letterSpacing: 1.4,
                  textTransform: "uppercase",
                }}
              >
                Biểu tượng
              </label>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {SPACE_ICONS.map((item) => (
                  <button
                    key={item}
                    onClick={() => onChangeIcon(item)}
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 4,
                      border: "none",
                      cursor: "pointer",
                      background: icon === item ? color : C.bgLight,
                      color: icon === item ? C.white : C.inkMid,
                      fontSize: 13,
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: icon === item ? shadows.badge : "none",
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* Members list */}
        <MemberList spaceId={spaceId} />
        <div
          style={{
            padding: "0 24px 22px",
            display: "flex",
            justifyContent: "flex-end",
            gap: 10,
          }}
        >
          <ClayBtn variant="ghost" size="sm" onClick={close}>
            Hủy
          </ClayBtn>
          <ClayBtn variant="primary" size="sm" onClick={onConfirm}>
            <Edit style={{ width: 13, height: 13 }} />
            Lưu thay đổi
          </ClayBtn>
        </div>
      </div>
    </div>
  );
}
