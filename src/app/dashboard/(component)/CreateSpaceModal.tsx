import { useState, useEffect, useRef } from "react";
import { X, Plus, Lock, Globe, Users } from "lucide-react";
import { ClayBtn, shadows } from "@/components/clay/ClayElements";
import { C } from "@/components/clay/color";
const font = "var(--font-mcm)";
const ease = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";

const COLORS = [
  { id: "terra", value: C.terra },
  { id: "mustard", value: C.mustard },
  { id: "olive", value: C.olive },
  { id: "steel", value: C.steel },
  { id: "coral", value: C.coral },
  { id: "walnut", value: C.walnut },
];

const ICONS = ["◆", "◉", "▲", "⬡", "◈", "★", "⬤", "▪"];

const ACCESS_OPTS = [
  {
    id: "private",
    icon: Lock,
    label: "Riêng tư",
    desc: "Chỉ thành viên được mời",
  },
  { id: "team", icon: Users, label: "Nhóm", desc: "Mọi người trong workspace" },
  { id: "public", icon: Globe, label: "Công khai", desc: "Ai cũng có thể xem" },
];

interface Props {
  onClose: () => void;
  onConfirm: (space: {
    name: string;
    color: string;
    icon: string;
    access: string;
  }) => void;
}

export function CreateSpaceModal({ onClose, onConfirm }: Props) {
  const [name, setName] = useState("");
  const [color, setColor] = useState(COLORS[0].value);
  const [icon, setIcon] = useState(ICONS[0]);
  const [access, setAccess] = useState("private");
  const [visible, setVisible] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
    setTimeout(() => inputRef.current?.focus(), 180);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function handleClose() {
    setVisible(false);
    setTimeout(onClose, 200);
  }

  function handleConfirm() {
    onConfirm({ name: name.trim() || "Không gian mới", color, icon, access });
  }

  return (
    <div
      onClick={handleClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        background: `rgba(44, 36, 22, ${visible ? 0.48 : 0})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        backdropFilter: visible ? "blur(2px)" : "none",
        transition: `background 0.22s ${ease}, backdrop-filter 0.22s ${ease}`,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: 500,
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
          transition: `transform 0.22s ${ease}, opacity 0.22s ${ease}`,
        }}
      >
        {/* ── Header ── */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 24px 0",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 4,
                background: color,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                fontSize: 15,
                transition: `background 0.2s ease`,
              }}
            >
              {icon}
            </div>
            <h2
              style={{
                margin: 0,
                fontFamily: font,
                fontWeight: 800,
                fontSize: 16,
                color: C.ink,
                letterSpacing: 0.4,
              }}
            >
              Tạo không gian mới
            </h2>
          </div>

          <button
            onClick={handleClose}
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
              transition: `all 0.14s ease`,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = C.bgLight;
              (e.currentTarget as HTMLElement).style.color = C.terra;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "transparent";
              (e.currentTarget as HTMLElement).style.color = C.muted;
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

        {/* ── Body ── */}
        <div
          style={{
            padding: "22px 24px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          {/* Name */}
          <div>
            <label style={labelStyle}>Tên không gian</label>
            <input
              ref={inputRef}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleConfirm();
              }}
              placeholder="Ví dụ: Thiết kế sản phẩm, Marketing, Kỹ thuật…"
              style={inputStyle(false)}
              onFocus={(e) =>
                Object.assign((e.currentTarget as HTMLElement).style, {
                  borderColor: C.terra,
                  boxShadow: shadows.inputFocus,
                })
              }
              onBlur={(e) =>
                Object.assign((e.currentTarget as HTMLElement).style, {
                  borderColor: "rgba(44,36,22,0.14)",
                  boxShadow: shadows.input,
                })
              }
            />
          </div>

          {/* Color + Icon row */}
          <div style={{ display: "flex", gap: 20 }}>
            {/* Color */}
            <div style={{ flex: 1 }}>
              <label style={labelStyle}>Màu sắc</label>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {COLORS.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setColor(c.value)}
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: c.value,
                      border: "none",
                      cursor: "pointer",
                      outline:
                        color === c.value
                          ? `2.5px solid ${C.ink}`
                          : "2.5px solid transparent",
                      outlineOffset: 2,
                      transform: color === c.value ? "scale(1.18)" : "scale(1)",
                      transition: `all 0.16s ease`,
                      boxShadow: color === c.value ? shadows.badge : "none",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Icon */}
            <div style={{ flex: 1 }}>
              <label style={labelStyle}>Biểu tượng</label>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {ICONS.map((ic) => (
                  <button
                    key={ic}
                    onClick={() => setIcon(ic)}
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 4,
                      border: "none",
                      cursor: "pointer",
                      background: icon === ic ? color : C.bgLight,
                      color: icon === ic ? "#fff" : C.inkMid,
                      fontSize: 13,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: icon === ic ? shadows.badge : "none",
                      transform: icon === ic ? "scale(1.12)" : "scale(1)",
                      transition: `all 0.16s ease`,
                    }}
                  >
                    {ic}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Access level */}
          <div>
            <label style={labelStyle}>Quyền truy cập</label>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {ACCESS_OPTS.map((opt) => {
                const active = access === opt.id;
                const Icon = opt.icon;
                return (
                  <AccessOption
                    key={opt.id}
                    active={active}
                    color={color}
                    icon={<Icon style={{ width: 13, height: 13 }} />}
                    label={opt.label}
                    desc={opt.desc}
                    onClick={() => setAccess(opt.id)}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Footer ── */}
        <div
          style={{
            padding: "0 24px 22px",
            display: "flex",
            justifyContent: "flex-end",
            gap: 10,
          }}
        >
          <ClayBtn variant="ghost" size="sm" onClick={handleClose}>
            Hủy
          </ClayBtn>
          <ClayBtn variant="primary" size="sm" onClick={handleConfirm}>
            <Plus style={{ width: 13, height: 13 }} />
            Tạo không gian
          </ClayBtn>
        </div>
      </div>
    </div>
  );
}

/* ─── Access Option Row ──────────────────────────────────────────────────── */
function AccessOption({
  active,
  color,
  icon,
  label,
  desc,
  onClick,
}: {
  active: boolean;
  color: string;
  icon: React.ReactNode;
  label: string;
  desc: string;
  onClick: () => void;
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
        gap: 12,
        padding: "9px 12px",
        borderRadius: 5,
        border: "none",
        cursor: "pointer",
        textAlign: "left",
        background: active
          ? `color-mix(in srgb, ${color} 12%, ${C.bgLight} 88%)`
          : hov
            ? C.bgLight
            : "transparent",
        outline: active
          ? `1.5px solid color-mix(in srgb, ${color} 50%, transparent 50%)`
          : "1.5px solid transparent",
        transition: `all 0.16s ease`,
      }}
    >
      {/* Radio dot */}
      <div
        style={{
          width: 16,
          height: 16,
          borderRadius: "50%",
          flexShrink: 0,
          border: `2px solid ${active ? color : "rgba(44,36,22,0.20)"}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: `border-color 0.16s ease`,
        }}
      >
        {active && (
          <div
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: color,
            }}
          />
        )}
      </div>

      {/* Icon blob */}
      <div
        style={{
          width: 28,
          height: 28,
          borderRadius: 4,
          flexShrink: 0,
          background: active ? color : "rgba(44,36,22,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: active ? "#fff" : C.muted,
          transition: `all 0.16s ease`,
        }}
      >
        {icon}
      </div>

      {/* Text */}
      <div>
        <div
          style={{
            fontFamily: "var(--font-mcm)",
            fontWeight: 700,
            fontSize: 12,
            color: active ? C.ink : C.inkMid,
            letterSpacing: 0.2,
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontFamily: "var(--font-mcm)",
            fontWeight: 400,
            fontSize: 11,
            color: C.muted,
            marginTop: 1,
          }}
        >
          {desc}
        </div>
      </div>
    </button>
  );
}

/* ─── Style helpers ──────────────────────────────────────────────────────── */
const labelStyle: React.CSSProperties = {
  display: "block",
  marginBottom: 8,
  fontFamily: "var(--font-mcm)",
  fontWeight: 700,
  fontSize: 10,
  color: C.inkMid,
  letterSpacing: 1.4,
  textTransform: "uppercase",
};

function inputStyle(_focused: boolean): React.CSSProperties {
  return {
    width: "100%",
    padding: "11px 14px",
    background: C.bgLight,
    border: `1.5px solid rgba(44,36,22,0.14)`,
    borderRadius: 4,
    fontFamily: "var(--font-mcm)",
    fontWeight: 500,
    fontSize: 13,
    color: C.ink,
    outline: "none",
    boxShadow: shadows.input,
    transition: "all 0.18s ease",
    boxSizing: "border-box",
  };
}
