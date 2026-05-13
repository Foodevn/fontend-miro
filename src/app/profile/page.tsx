"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Camera,
  Check,
  Eye,
  EyeOff,
  Mail,
  Calendar,
  CreditCard,
  Globe,
  Shield,
  LogOut,
  Trash2,
  Edit3,
  Save,
  X,
  ChevronRight,
  LayoutDashboard,
  Star,
  AlertTriangle,
} from "lucide-react";
import { ClayBtn, ClayBg, shadows } from "@/components/clay/ClayElements";
import { C } from "@/components/clay/color";

/* ─── Constants ──────────────────────────────────────────────────────────── */
const font = "var(--font-mcm)";
const smooth = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";

const GRADIENTS = [
  { id: "terra", value: C.terra },
  { id: "mustard", value: C.mustard },
  { id: "olive", value: C.olive },
  { id: "steel", value: C.steel },
  { id: "coral", value: C.coral },
  { id: "walnut", value: C.walnut },
  { id: "teak", value: C.teak },
  { id: "ink", value: C.inkMid },
  { id: "r1", value: "linear-gradient(135deg,#d97642,#d4a574)" },
  { id: "r2", value: "linear-gradient(135deg,#4a7c59,#7d9ba8)" },
  { id: "r3", value: "linear-gradient(135deg,#e57a77,#d4a574)" },
  { id: "r4", value: "linear-gradient(135deg,#7d9ba8,#6b5d4f)" },
];

const EMOJIS = [
  "★",
  "✦",
  "◉",
  "▲",
  "◈",
  "⬡",
  "◎",
  "■",
  "●",
  "◆",
  "▶",
  "◀",
  "✚",
  "⊕",
  "⊗",
  "⊞",
  "😀",
  "😎",
  "🤩",
  "🦁",
  "🦊",
  "🐸",
  "🦄",
  "🚀",
];

/* ─── Section Card ───────────────────────────────────────────────────────── */
function SectionCard({
  title,
  icon,
  children,
  danger = false,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  danger?: boolean;
}) {
  return (
    <div
      style={{
        background: danger ? "#fdf5f5" : C.white,
        borderRadius: 6,
        padding: "22px 24px",
        border: `1px solid ${danger ? "rgba(229,122,119,0.20)" : "rgba(44,36,22,0.08)"}`,
        boxShadow: shadows.card,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 11,
          marginBottom: 20,
        }}
      >
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 4,
            flexShrink: 0,
            background: danger ? C.coralLight : C.mustardLight,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: `1px solid rgba(44,36,22,0.09)`,
            color: danger ? C.coral : C.terra,
          }}
        >
          {icon}
        </div>
        <h3
          style={{
            fontFamily: font,
            fontWeight: 800,
            fontSize: 14,
            color: danger ? C.coral : C.ink,
            margin: 0,
            letterSpacing: 0.2,
          }}
        >
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}

/* ─── Text Input ─────────────────────────────────────────────────────────── */
function MCMInput({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  disabled = false,
  rightElement,
}: {
  label?: string;
  value: string;
  onChange?: (v: string) => void;
  type?: string;
  placeholder?: string;
  disabled?: boolean;
  rightElement?: React.ReactNode;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      {label && (
        <label
          style={{
            display: "block",
            marginBottom: 7,
            fontFamily: font,
            fontWeight: 700,
            fontSize: 10,
            color: C.inkMid,
            letterSpacing: 1.2,
            textTransform: "uppercase",
          }}
        >
          {label}
        </label>
      )}
      <div style={{ position: "relative" }}>
        <input
          type={type}
          value={value}
          disabled={disabled}
          placeholder={placeholder}
          onChange={(e) => onChange?.(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: "100%",
            boxSizing: "border-box",
            padding: "11px 14px",
            paddingRight: rightElement ? 42 : 14,
            background: disabled ? C.bg : C.bgLight,
            border: `1.5px solid ${focused ? C.terra : "rgba(44,36,22,0.14)"}`,
            borderRadius: 4,
            outline: "none",
            fontFamily: font,
            fontWeight: 500,
            fontSize: 13,
            color: disabled ? C.muted : C.ink,
            boxShadow: focused ? `0 0 0 2.5px rgba(217,118,66,0.18)` : "none",
            transition: "all 0.16s ease",
            cursor: disabled ? "not-allowed" : "text",
          }}
        />
        {rightElement && (
          <div
            style={{
              position: "absolute",
              right: 10,
              top: "50%",
              transform: "translateY(-50%)",
            }}
          >
            {rightElement}
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Textarea ───────────────────────────────────────────────────────────── */
function MCMTextarea({
  label,
  value,
  onChange,
  placeholder,
}: {
  label?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      {label && (
        <label
          style={{
            display: "block",
            marginBottom: 7,
            fontFamily: font,
            fontWeight: 700,
            fontSize: 10,
            color: C.inkMid,
            letterSpacing: 1.2,
            textTransform: "uppercase",
          }}
        >
          {label}
        </label>
      )}
      <textarea
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        rows={3}
        style={{
          width: "100%",
          boxSizing: "border-box",
          resize: "vertical",
          padding: "11px 14px",
          background: C.bgLight,
          border: `1.5px solid ${focused ? C.terra : "rgba(44,36,22,0.14)"}`,
          borderRadius: 4,
          outline: "none",
          fontFamily: font,
          fontWeight: 500,
          fontSize: 13,
          color: C.ink,
          boxShadow: focused ? `0 0 0 2.5px rgba(217,118,66,0.18)` : "none",
          transition: "all 0.16s ease",
        }}
      />
    </div>
  );
}

/* ─── Save Toast ─────────────────────────────────────────────────────────── */
function SaveToast({ show }: { show: boolean }) {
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
          background: C.olive,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Check style={{ width: 12, height: 12, color: "#fff" }} />
      </div>
      Lưu thành công!
    </div>
  );
}

/* ─── Avatar ─────────────────────────────────────────────────────────────── */
function BigAvatar({
  gradient,
  emoji,
  name,
  size = 96,
}: {
  gradient: string;
  emoji: string | null;
  name: string;
  size?: number;
}) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.12,
        background: gradient,
        flexShrink: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 8px 24px rgba(44,36,22,0.18)",
        fontSize: emoji ? size * 0.4 : size * 0.36,
        fontFamily: font,
        fontWeight: 800,
        color: "#fff",
        userSelect: "none",
      }}
    >
      {emoji ?? name.slice(0, 1).toUpperCase()}
    </div>
  );
}

/* ─── Info Row ───────────────────────────────────────────────────────────── */
function InfoRow({
  icon,
  label,
  value,
  badge,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  badge?: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "11px 0",
        borderBottom: `1px solid rgba(44,36,22,0.07)`,
      }}
    >
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 4,
          flexShrink: 0,
          background: C.mustardLight,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: C.terra,
          border: `1px solid rgba(44,36,22,0.09)`,
        }}
      >
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <div
          style={{
            fontFamily: font,
            fontWeight: 700,
            fontSize: 10,
            color: C.muted,
            textTransform: "uppercase",
            letterSpacing: 1.0,
            marginBottom: 2,
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontFamily: font,
            fontWeight: 600,
            fontSize: 13,
            color: C.ink,
          }}
        >
          {value}
        </div>
      </div>
      {badge && (
        <div
          style={{
            padding: "3px 9px",
            borderRadius: 2,
            background: C.mustardLight,
            fontFamily: font,
            fontWeight: 700,
            fontSize: 10,
            color: C.inkMid,
            border: `1px solid rgba(44,36,22,0.10)`,
            letterSpacing: 0.6,
            textTransform: "uppercase",
          }}
        >
          {badge}
        </div>
      )}
    </div>
  );
}

/* ─── Danger Row ─────────────────────────────────────────────────────────── */
function DangerRow({
  icon,
  title,
  desc,
  btnLabel,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  btnLabel: string;
  onClick: () => void;
}) {
  const [hov, setHov] = useState(false);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 14,
        padding: "12px 14px",
        background: "#fdf5f5",
        borderRadius: 4,
        border: `1px solid rgba(229,122,119,0.18)`,
        flexWrap: "wrap",
      }}
    >
      <div
        style={{ display: "flex", alignItems: "flex-start", gap: 9, flex: 1 }}
      >
        <div style={{ color: C.coral, marginTop: 1, flexShrink: 0 }}>
          {icon}
        </div>
        <div>
          <div
            style={{
              fontFamily: font,
              fontWeight: 700,
              fontSize: 13,
              color: "#7f2020",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontFamily: font,
              fontWeight: 400,
              fontSize: 12,
              color: "#a33030",
              marginTop: 2,
            }}
          >
            {desc}
          </div>
        </div>
      </div>
      <button
        onClick={onClick}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          padding: "7px 16px",
          border: `1px solid rgba(229,122,119,0.35)`,
          borderRadius: 3,
          cursor: "pointer",
          background: hov ? C.coral : C.coralLight,
          fontFamily: font,
          fontWeight: 700,
          fontSize: 12,
          color: hov ? "#fff" : "#7f2020",
          letterSpacing: 0.4,
          textTransform: "uppercase",
          transition: `all 0.15s ${smooth}`,
          flexShrink: 0,
          whiteSpace: "nowrap",
        }}
      >
        {btnLabel}
      </button>
    </div>
  );
}

/* ─── Profile Page ───────────────────────────────────────────────────────── */
export default function Profile() {
  const router = useRouter();

  const [displayName, setDisplayName] = useState("Hoàng Phúc");
  const [bio, setBio] = useState("Nhà thiết kế sản phẩm · Người yêu Miro 💜");
  const [nameEdit, setNameEdit] = useState("Hoàng Phúc");
  const [bioEdit, setBioEdit] = useState(
    "Nhà thiết kế sản phẩm · Người yêu Miro 💜",
  );

  const [avatarGrad, setAvatarGrad] = useState(GRADIENTS[0].value);
  const [avatarGradEdit, setAvatarGradEdit] = useState(GRADIENTS[0].value);
  const [avatarEmoji, setAvatarEmoji] = useState<string | null>("★");
  const [avatarEmojiEdit, setAvatarEmojiEdit] = useState<string | null>("★");
  const [emojiNone, setEmojiNone] = useState(false);

  const [pwCurrent, setPwCurrent] = useState("");
  const [pwNew, setPwNew] = useState("");
  const [pwConfirm, setPwConfirm] = useState("");
  const [showPw, setShowPw] = useState({ cur: false, new: false, con: false });
  const [pwError, setPwError] = useState("");

  const [toast, setToast] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = () => {
    setToast(true);
    if (toastTimer.current) {
      clearTimeout(toastTimer.current);
    }
    toastTimer.current = setTimeout(() => setToast(false), 2400);
  };

  const saveProfile = () => {
    setDisplayName(nameEdit);
    setBio(bioEdit);
    showToast();
  };
  const saveAvatar = () => {
    setAvatarGrad(avatarGradEdit);
    setAvatarEmoji(emojiNone ? null : avatarEmojiEdit);
    showToast();
  };

  const savePw = () => {
    if (!pwCurrent) {
      setPwError("Nhập mật khẩu hiện tại.");
      return;
    }
    if (pwNew.length < 6) {
      setPwError("Mật khẩu mới tối thiểu 6 ký tự.");
      return;
    }
    if (pwNew !== pwConfirm) {
      setPwError("Mật khẩu xác nhận không khớp.");
      return;
    }
    setPwError("");
    setPwCurrent("");
    setPwNew("");
    setPwConfirm("");
    showToast();
  };

  const pwStrength = (() => {
    const p = pwNew;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 6) s++;
    if (p.length >= 10) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  })();
  const strengthColor = ["", C.coral, C.mustard, C.teak, C.olive, "#2d7a4a"][
    pwStrength
  ];
  const strengthLabel = ["", "Yếu", "Trung bình", "Khá", "Mạnh", "Rất mạnh"][
    pwStrength
  ];

  useEffect(
    () => () => {
      if (toastTimer.current) {
        clearTimeout(toastTimer.current);
      }
    },
    [],
  );

  return (
    <div
      style={{
        userSelect: "none",
        minHeight: "100vh",
        background: C.bg,
        fontFamily: font,
        position: "relative",
      }}
    >
      <ClayBg />

      {/* ── Topbar ── */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "rgba(253,248,243,0.94)",
          backdropFilter: "blur(16px)",
          borderBottom: `1px solid rgba(44,36,22,0.08)`,
          boxShadow: "0 1px 8px rgba(44,36,22,0.06)",
          padding: "10px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <ClayBtn
            variant="ghost"
            size="sm"
            onClick={() => router.push("/dashboard")}
          >
            <ArrowLeft style={{ width: 13, height: 13 }} /> Bảng điều khiển
          </ClayBtn>
          <div
            style={{ width: 1, height: 20, background: "rgba(44,36,22,0.12)" }}
          />
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <BigAvatar
              gradient={avatarGrad}
              emoji={avatarEmoji}
              name={displayName}
              size={30}
            />
            <div>
              <div
                style={{
                  fontFamily: font,
                  fontWeight: 700,
                  fontSize: 13,
                  color: C.ink,
                  lineHeight: 1.2,
                }}
              >
                {displayName}
              </div>
              <div
                style={{
                  fontFamily: font,
                  fontWeight: 400,
                  fontSize: 10,
                  color: C.muted,
                  letterSpacing: 0.5,
                  textTransform: "uppercase",
                }}
              >
                Hồ sơ cá nhân
              </div>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 3,
              background: C.terra,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: font,
              fontWeight: 800,
              fontSize: 13,
              color: "#fff",
            }}
          >
            M
          </div>
          <span
            style={{
              fontFamily: font,
              fontWeight: 800,
              fontSize: 15,
              color: C.ink,
            }}
          >
            miro
          </span>
        </div>
      </div>

      {/* ── Page title ── */}
      <div
        style={{
          maxWidth: 1060,
          margin: "0 auto",
          padding: "32px 24px 0",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Color stripe */}
        <div style={{ display: "flex", gap: 3, marginBottom: 16 }}>
          {[C.terra, C.mustard, C.olive, C.steel, C.coral].map((c) => (
            <div
              key={c}
              style={{ width: 28, height: 4, borderRadius: 2, background: c }}
            />
          ))}
        </div>
        <h1
          style={{
            fontFamily: font,
            fontWeight: 800,
            fontSize: "clamp(22px, 3.5vw, 32px)",
            color: C.ink,
            letterSpacing: -0.3,
            margin: 0,
          }}
        >
          Hồ Sơ Người Dùng
        </h1>
        <p
          style={{
            fontFamily: font,
            fontWeight: 400,
            fontSize: 13,
            color: C.muted,
            marginTop: 6,
            letterSpacing: 0.2,
          }}
        >
          Chỉnh sửa thông tin cá nhân và cài đặt tài khoản của bạn
        </p>
      </div>

      {/* ── Content ── */}
      <div
        style={{
          maxWidth: 1060,
          margin: "0 auto",
          padding: "22px 24px 60px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr", gap: 20 }}
          className="profile-grid"
        >
          {/* ── LEFT ── */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Profile preview card */}
            <div
              style={{
                background: C.white,
                borderRadius: 6,
                overflow: "hidden",
                border: `1px solid rgba(44,36,22,0.08)`,
                boxShadow: shadows.card,
              }}
            >
              {/* Banner */}
              <div
                style={{
                  height: 80,
                  background: avatarGrad,
                  position: "relative",
                }}
              >
                {/* MCM geometric stripe */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    gap: 0,
                  }}
                >
                  {[0.15, 0.12, 0.08, 0.05, 0.03].map((opacity, i) => (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        background: `rgba(255,255,255,${opacity})`,
                      }}
                    />
                  ))}
                </div>
              </div>

              <div style={{ padding: "0 22px 22px" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-end",
                    gap: 14,
                    marginTop: -36,
                    marginBottom: 14,
                  }}
                >
                  <div style={{ position: "relative" }}>
                    <BigAvatar
                      gradient={avatarGrad}
                      emoji={avatarEmoji}
                      name={displayName}
                      size={76}
                    />
                    <div
                      style={{
                        position: "absolute",
                        bottom: -4,
                        right: -4,
                        width: 24,
                        height: 24,
                        borderRadius: 3,
                        background: C.terra,
                        border: `2px solid ${C.white}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                      }}
                      onClick={() =>
                        document
                          .getElementById("avatar-section")
                          ?.scrollIntoView({ behavior: "smooth" })
                      }
                    >
                      <Camera
                        style={{ width: 11, height: 11, color: "#fff" }}
                      />
                    </div>
                  </div>
                  <div style={{ paddingBottom: 4 }}>
                    <div
                      style={{
                        fontFamily: font,
                        fontWeight: 800,
                        fontSize: 18,
                        color: C.ink,
                        letterSpacing: -0.2,
                      }}
                    >
                      {displayName}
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
                      {bio}
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr",
                    gap: 8,
                  }}
                >
                  {[
                    { label: "Boards", value: "4", color: C.mustardLight },
                    { label: "Mẫu", value: "12", color: "#e8f0ec" },
                    {
                      label: "Ngày tham gia",
                      value: "180",
                      color: C.steelLight,
                    },
                  ].map((st) => (
                    <div
                      key={st.label}
                      style={{
                        background: st.color,
                        borderRadius: 4,
                        padding: "10px 8px",
                        textAlign: "center",
                        border: `1px solid rgba(44,36,22,0.08)`,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: font,
                          fontWeight: 800,
                          fontSize: 18,
                          color: C.ink,
                        }}
                      >
                        {st.value}
                      </div>
                      <div
                        style={{
                          fontFamily: font,
                          fontWeight: 600,
                          fontSize: 10,
                          color: C.muted,
                          letterSpacing: 0.6,
                          textTransform: "uppercase",
                        }}
                      >
                        {st.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Plan card */}
            <div
              style={{
                borderRadius: 6,
                overflow: "hidden",
                background: C.ink,
                padding: "20px 22px",
                boxShadow: "0 8px 24px rgba(44,36,22,0.20)",
                position: "relative",
              }}
            >
              {/* Starburst decoration */}
              <svg
                style={{
                  position: "absolute",
                  top: -20,
                  right: -20,
                  opacity: 0.08,
                }}
                width="140"
                height="140"
                viewBox="0 0 140 140"
                fill="none"
              >
                <g transform="translate(70,70)">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <line
                      key={i}
                      x1="0"
                      y1="0"
                      x2={Math.cos((i * Math.PI) / 6) * 65}
                      y2={Math.sin((i * Math.PI) / 6) * 65}
                      stroke={C.mustard}
                      strokeWidth={i % 2 === 0 ? 2 : 1}
                    />
                  ))}
                  <circle cx="0" cy="0" r="8" fill={C.mustard} />
                </g>
              </svg>
              <div
                style={{
                  fontFamily: font,
                  fontWeight: 700,
                  fontSize: 10,
                  color: C.sidebarMuted,
                  textTransform: "uppercase",
                  letterSpacing: 1.2,
                  marginBottom: 5,
                }}
              >
                Gói hiện tại
              </div>
              <div
                style={{
                  fontFamily: font,
                  fontWeight: 800,
                  fontSize: 22,
                  color: C.white,
                  marginBottom: 4,
                  letterSpacing: -0.2,
                }}
              >
                Gói Miễn Phí
              </div>
              <div
                style={{
                  fontFamily: font,
                  fontWeight: 400,
                  fontSize: 12,
                  color: C.sidebarMuted,
                  marginBottom: 14,
                  letterSpacing: 0.2,
                }}
              >
                3 boards · Cộng tác không giới hạn
              </div>
              <ClayBtn variant="white" size="sm" onClick={() => {}}>
                Nâng cấp lên Pro{" "}
                <ChevronRight style={{ width: 12, height: 12 }} />
              </ClayBtn>
            </div>

            {/* Quick links */}
            <div
              style={{
                background: C.white,
                borderRadius: 6,
                padding: "12px 14px",
                border: `1px solid rgba(44,36,22,0.08)`,
                boxShadow: shadows.card,
                display: "flex",
                flexDirection: "column",
                gap: 3,
              }}
            >
              {[
                {
                  icon: <LayoutDashboard style={{ width: 13, height: 13 }} />,
                  label: "Về Bảng điều khiển",
                  action: () => router.push("/dashboard"),
                },
                {
                  icon: <Star style={{ width: 13, height: 13 }} />,
                  label: "Boards yêu thích",
                  action: () => router.push("/dashboard"),
                },
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={item.action}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 9,
                    padding: "8px 10px",
                    borderRadius: 3,
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                    fontFamily: font,
                    fontWeight: 600,
                    fontSize: 13,
                    color: C.inkMid,
                    transition: "all 0.13s ease",
                    textAlign: "left",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background =
                      C.bgLight;
                    (e.currentTarget as HTMLElement).style.color = C.terra;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background =
                      "transparent";
                    (e.currentTarget as HTMLElement).style.color = C.inkMid;
                  }}
                >
                  {item.icon} {item.label}
                  <ChevronRight
                    style={{
                      width: 12,
                      height: 12,
                      marginLeft: "auto",
                      color: C.muted,
                    }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* ── RIGHT ── */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Edit profile */}
            <SectionCard
              title="Chỉnh sửa hồ sơ"
              icon={<Edit3 style={{ width: 15, height: 15 }} />}
            >
              <div
                style={{ display: "flex", flexDirection: "column", gap: 14 }}
              >
                <MCMInput
                  label="Tên hiển thị"
                  value={nameEdit}
                  onChange={setNameEdit}
                  placeholder="Tên của bạn"
                />
                <MCMTextarea
                  label="Tiểu sử"
                  value={bioEdit}
                  onChange={setBioEdit}
                  placeholder="Giới thiệu ngắn về bạn..."
                />
                <div
                  style={{
                    display: "flex",
                    justifyContent: "flex-end",
                    gap: 8,
                  }}
                >
                  <ClayBtn
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setNameEdit(displayName);
                      setBioEdit(bio);
                    }}
                  >
                    <X style={{ width: 12, height: 12 }} /> Hủy
                  </ClayBtn>
                  <ClayBtn variant="primary" size="sm" onClick={saveProfile}>
                    <Save style={{ width: 12, height: 12 }} /> Lưu thay đổi
                  </ClayBtn>
                </div>
              </div>
            </SectionCard>

            {/* Avatar Studio */}
            <SectionCard
              title="Studio Avatar"
              icon={<Camera style={{ width: 15, height: 15 }} />}
            >
              <div
                id="avatar-section"
                style={{ display: "flex", flexDirection: "column", gap: 18 }}
              >
                {/* Preview */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    padding: "14px 16px",
                    background: C.bgLight,
                    borderRadius: 4,
                    border: `1px solid rgba(44,36,22,0.08)`,
                  }}
                >
                  <BigAvatar
                    gradient={avatarGradEdit}
                    emoji={emojiNone ? null : avatarEmojiEdit}
                    name={nameEdit}
                    size={64}
                  />
                  <div>
                    <div
                      style={{
                        fontFamily: font,
                        fontWeight: 700,
                        fontSize: 13,
                        color: C.ink,
                      }}
                    >
                      Xem trước
                    </div>
                    <div
                      style={{
                        fontFamily: font,
                        fontWeight: 400,
                        fontSize: 11,
                        color: C.muted,
                        marginTop: 3,
                        letterSpacing: 0.2,
                      }}
                    >
                      {emojiNone
                        ? "Hiển thị chữ cái đầu"
                        : `Ký hiệu: ${avatarEmojiEdit}`}
                    </div>
                  </div>
                </div>

                {/* Color swatches */}
                <div>
                  <div
                    style={{
                      fontFamily: font,
                      fontWeight: 700,
                      fontSize: 10,
                      color: C.inkMid,
                      letterSpacing: 1.2,
                      textTransform: "uppercase",
                      marginBottom: 10,
                    }}
                  >
                    Màu nền
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {GRADIENTS.map((g) => {
                      const sel = avatarGradEdit === g.value;
                      return (
                        <button
                          key={g.id}
                          onClick={() => setAvatarGradEdit(g.value)}
                          style={{
                            width: 34,
                            height: 34,
                            borderRadius: 4,
                            border: sel
                              ? `2px solid ${C.ink}`
                              : "2px solid transparent",
                            cursor: "pointer",
                            background: g.value,
                            outline: sel
                              ? `3px solid rgba(44,36,22,0.3)`
                              : "none",
                            outlineOffset: 2,
                            transform: sel ? "scale(1.12)" : "scale(1)",
                            transition: `all 0.18s ${smooth}`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          {sel && (
                            <Check
                              style={{ width: 14, height: 14, color: "#fff" }}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Symbol picker */}
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 10,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: font,
                        fontWeight: 700,
                        fontSize: 10,
                        color: C.inkMid,
                        letterSpacing: 1.2,
                        textTransform: "uppercase",
                      }}
                    >
                      Ký hiệu avatar
                    </div>
                    <button
                      onClick={() => setEmojiNone(!emojiNone)}
                      style={{
                        padding: "3px 10px",
                        border: `1px solid rgba(44,36,22,0.14)`,
                        borderRadius: 3,
                        cursor: "pointer",
                        background: emojiNone ? C.mustardLight : C.bgLight,
                        fontFamily: font,
                        fontWeight: 600,
                        fontSize: 11,
                        color: C.inkMid,
                        letterSpacing: 0.4,
                        textTransform: "uppercase",
                        transition: "all 0.14s ease",
                      }}
                    >
                      {emojiNone ? "✓ Dùng chữ cái" : "Dùng chữ cái"}
                    </button>
                  </div>
                  {!emojiNone && (
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(8, 1fr)",
                        gap: 5,
                      }}
                    >
                      {EMOJIS.map((em) => {
                        const sel = avatarEmojiEdit === em;
                        return (
                          <button
                            key={em}
                            onClick={() => setAvatarEmojiEdit(em)}
                            style={{
                              width: "100%",
                              aspectRatio: "1",
                              border: sel
                                ? `1.5px solid ${C.terra}`
                                : `1px solid rgba(44,36,22,0.10)`,
                              cursor: "pointer",
                              borderRadius: 3,
                              fontSize: 18,
                              background: sel ? C.mustardLight : C.bgLight,
                              transform: sel ? "scale(1.14)" : "scale(1)",
                              transition: `all 0.16s ${smooth}`,
                            }}
                          >
                            {em}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "flex-end",
                    gap: 8,
                  }}
                >
                  <ClayBtn
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setAvatarGradEdit(avatarGrad);
                      setAvatarEmojiEdit(avatarEmoji);
                      setEmojiNone(!avatarEmoji);
                    }}
                  >
                    <X style={{ width: 12, height: 12 }} /> Hủy
                  </ClayBtn>
                  <ClayBtn variant="primary" size="sm" onClick={saveAvatar}>
                    <Save style={{ width: 12, height: 12 }} /> Áp dụng avatar
                  </ClayBtn>
                </div>
              </div>
            </SectionCard>

            {/* Account info */}
            <SectionCard
              title="Thông tin tài khoản"
              icon={<Mail style={{ width: 15, height: 15 }} />}
            >
              <div style={{ marginTop: -6 }}>
                <InfoRow
                  icon={<Mail style={{ width: 13, height: 13 }} />}
                  label="Email"
                  value="hoangphuc@startup.io"
                />
                <InfoRow
                  icon={<CreditCard style={{ width: 13, height: 13 }} />}
                  label="Gói dịch vụ"
                  value="Gói Miễn Phí"
                  badge="Miễn phí"
                />
                <InfoRow
                  icon={<Calendar style={{ width: 13, height: 13 }} />}
                  label="Tham gia từ"
                  value="12 tháng 11, 2025"
                />
                <InfoRow
                  icon={<Globe style={{ width: 13, height: 13 }} />}
                  label="Ngôn ngữ"
                  value="Tiếng Việt 🇻🇳"
                />
                <div style={{ paddingTop: 14 }}>
                  <MCMInput
                    label="Email"
                    value="hoangphuc@startup.io"
                    disabled
                  />
                </div>
              </div>
            </SectionCard>

            {/* Security */}
            <SectionCard
              title="Bảo mật"
              icon={<Shield style={{ width: 15, height: 15 }} />}
            >
              <div
                style={{ display: "flex", flexDirection: "column", gap: 12 }}
              >
                {/* 2FA */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "12px 14px",
                    background: C.bgLight,
                    borderRadius: 4,
                    border: `1px solid rgba(44,36,22,0.08)`,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: font,
                        fontWeight: 700,
                        fontSize: 13,
                        color: C.ink,
                      }}
                    >
                      Xác thực 2 bước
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
                      Bảo vệ tài khoản với OTP
                    </div>
                  </div>
                  <div
                    style={{
                      padding: "4px 12px",
                      borderRadius: 2,
                      background: C.mustardLight,
                      fontFamily: font,
                      fontWeight: 700,
                      fontSize: 11,
                      color: C.inkMid,
                      border: `1px solid rgba(44,36,22,0.10)`,
                      cursor: "pointer",
                      letterSpacing: 0.6,
                      textTransform: "uppercase",
                    }}
                  >
                    Thiết lập
                  </div>
                </div>

                <div
                  style={{
                    fontFamily: font,
                    fontWeight: 700,
                    fontSize: 10,
                    color: C.inkMid,
                    letterSpacing: 1.2,
                    textTransform: "uppercase",
                    marginTop: 4,
                  }}
                >
                  Đổi mật khẩu
                </div>

                {pwError && (
                  <div
                    style={{
                      background: "#fdf5f5",
                      borderRadius: 4,
                      padding: "9px 12px",
                      fontFamily: font,
                      fontWeight: 600,
                      fontSize: 12,
                      color: C.coral,
                      border: `1px solid rgba(229,122,119,0.22)`,
                    }}
                  >
                    ⚠ {pwError}
                  </div>
                )}

                <MCMInput
                  label="Mật khẩu hiện tại"
                  type={showPw.cur ? "text" : "password"}
                  value={pwCurrent}
                  onChange={setPwCurrent}
                  placeholder="••••••••"
                  rightElement={
                    <button
                      type="button"
                      onClick={() => setShowPw((p) => ({ ...p, cur: !p.cur }))}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: C.muted,
                        display: "flex",
                      }}
                    >
                      {showPw.cur ? (
                        <EyeOff style={{ width: 14, height: 14 }} />
                      ) : (
                        <Eye style={{ width: 14, height: 14 }} />
                      )}
                    </button>
                  }
                />
                <MCMInput
                  label="Mật khẩu mới"
                  type={showPw.new ? "text" : "password"}
                  value={pwNew}
                  onChange={setPwNew}
                  placeholder="Tối thiểu 6 ký tự"
                  rightElement={
                    <button
                      type="button"
                      onClick={() => setShowPw((p) => ({ ...p, new: !p.new }))}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: C.muted,
                        display: "flex",
                      }}
                    >
                      {showPw.new ? (
                        <EyeOff style={{ width: 14, height: 14 }} />
                      ) : (
                        <Eye style={{ width: 14, height: 14 }} />
                      )}
                    </button>
                  }
                />

                {pwNew && (
                  <div>
                    <div style={{ display: "flex", gap: 3, marginBottom: 4 }}>
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div
                          key={i}
                          style={{
                            flex: 1,
                            height: 4,
                            borderRadius: 2,
                            background:
                              i <= pwStrength
                                ? strengthColor
                                : "rgba(44,36,22,0.10)",
                            transition: "background 0.25s ease",
                          }}
                        />
                      ))}
                    </div>
                    <div
                      style={{
                        fontFamily: font,
                        fontWeight: 600,
                        fontSize: 11,
                        color: strengthColor,
                        letterSpacing: 0.3,
                      }}
                    >
                      {strengthLabel}
                    </div>
                  </div>
                )}

                <MCMInput
                  label="Xác nhận mật khẩu mới"
                  type={showPw.con ? "text" : "password"}
                  value={pwConfirm}
                  onChange={setPwConfirm}
                  placeholder="Nhập lại mật khẩu mới"
                  rightElement={
                    <button
                      type="button"
                      onClick={() => setShowPw((p) => ({ ...p, con: !p.con }))}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: C.muted,
                        display: "flex",
                      }}
                    >
                      {showPw.con ? (
                        <EyeOff style={{ width: 14, height: 14 }} />
                      ) : (
                        <Eye style={{ width: 14, height: 14 }} />
                      )}
                    </button>
                  }
                />

                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <ClayBtn variant="primary" size="sm" onClick={savePw}>
                    <Shield style={{ width: 12, height: 12 }} /> Cập nhật mật
                    khẩu
                  </ClayBtn>
                </div>
              </div>
            </SectionCard>

            {/* Danger zone */}
            <SectionCard
              title="Vùng nguy hiểm"
              icon={<AlertTriangle style={{ width: 15, height: 15 }} />}
              danger
            >
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                <DangerRow
                  icon={<LogOut style={{ width: 14, height: 14 }} />}
                  title="Đăng xuất khỏi tất cả thiết bị"
                  desc="Kết thúc mọi phiên đăng nhập đang hoạt động"
                  btnLabel="Đăng xuất"
                  onClick={() => router.push("/login")}
                />
                <DangerRow
                  icon={<Trash2 style={{ width: 14, height: 14 }} />}
                  title="Xóa tài khoản"
                  desc="Hành động này không thể hoàn tác. Tất cả dữ liệu sẽ bị xóa vĩnh viễn."
                  btnLabel="Xóa tài khoản"
                  onClick={() => {}}
                />
              </div>
            </SectionCard>
          </div>
        </div>
      </div>

      <SaveToast show={toast} />

      <style>{`
        @media (min-width: 860px) {
          .profile-grid { grid-template-columns: 300px 1fr !important; }
        }
      `}</style>
    </div>
  );
}
