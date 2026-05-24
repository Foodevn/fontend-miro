"use client";

import { useState, useRef, useEffect } from "react";
import {
  X,
  Copy,
  Check,
  Link2,
  Mail,
  Users,
  ChevronDown,
  Send,
  Crown,
  Shield,
  Eye,
  Layers,
  Search,
} from "lucide-react";
import { ClayBtn } from "@/components/clay/ClayElements";
import { C } from "@/components/clay/color";
import { Space } from "@/type/Space";

/* ─── Types ──────────────────────────────────────────────────────────────── */
type Role = "admin" | "editor" | "viewer";

const roleOptions = [
  {
    value: "admin" as Role,
    label: "Quản trị",
    icon: <Crown style={{ width: 11, height: 11 }} />,
    desc: "Toàn quyền",
    color: C.mustard,
    textColor: C.inkMid,
  },
  {
    value: "editor" as Role,
    label: "Biên tập",
    icon: <Shield style={{ width: 11, height: 11 }} />,
    desc: "Chỉnh sửa",
    color: C.oliveLight,
    textColor: C.olive,
  },
  {
    value: "viewer" as Role,
    label: "Chỉ xem",
    icon: <Eye style={{ width: 11, height: 11 }} />,
    desc: "Chỉ xem",
    color: C.steelLight,
    textColor: C.steel,
  },
];

const font = "var(--font-mcm)";
const smooth = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";
/* ─── RoleDropdown ───────────────────────────────────────────────────────── */
function RoleDropdown({
  value,
  onChange,
  small,
}: {
  value: Role;
  onChange: (r: Role) => void;
  small?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const opt = roleOptions.find((r) => r.value === value)!;

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 5,
          padding: small ? "3px 9px" : "6px 12px",
          borderRadius: 3,
          border: `1px solid rgba(44,36,22,0.14)`,
          background: opt.color,
          cursor: "pointer",
          fontFamily: font,
          fontWeight: 700,
          fontSize: small ? 11 : 12,
          color: opt.textColor,
          letterSpacing: 0.4,
          textTransform: "uppercase",
          transition: `all 0.14s ${smooth}`,
        }}
      >
        {opt.icon} {opt.label}
        <ChevronDown style={{ width: 10, height: 10, opacity: 0.6 }} />
      </button>
      {open && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 5px)",
            right: 0,
            background: C.white,
            borderRadius: 4,
            padding: 5,
            border: `1px solid rgba(44,36,22,0.12)`,
            boxShadow:
              "0 8px 24px rgba(44,36,22,0.14), 0 3px 8px rgba(44,36,22,0.08)",
            zIndex: 200,
            minWidth: 155,
            animation: `mcmDropIn 0.16s ${smooth}`,
          }}
        >
          {roleOptions.map((o) => (
            <button
              key={o.value}
              onClick={() => {
                onChange(o.value);
                setOpen(false);
              }}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 8,
                padding: "7px 10px",
                border: "none",
                borderRadius: 3,
                background: value === o.value ? C.bgLight : "transparent",
                cursor: "pointer",
                fontFamily: font,
                fontWeight: 600,
                fontSize: 12,
                color: value === o.value ? C.terra : C.inkMid,
                transition: "all 0.10s ease",
              }}
              onMouseEnter={(e) => {
                if (value !== o.value)
                  (e.currentTarget as HTMLElement).style.background = C.bgLight;
              }}
              onMouseLeave={(e) => {
                if (value !== o.value)
                  (e.currentTarget as HTMLElement).style.background =
                    "transparent";
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                {o.icon} {o.label}
              </span>
              <span
                style={{ fontSize: 10, color: C.muted, letterSpacing: 0.3 }}
              >
                {o.desc}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── InviteModal ────────────────────────────────────────────────────────── */
export function InviteModal({
  SPACES,
  onClose,
}: {
  SPACES: Space[];
  onClose: () => void;
}) {
  const [emailInput, setEmailInput] = useState("");
  const [emailFocused, setEmailFocused] = useState(false);
  const [pendingEmails, setPending] = useState<string[]>([]);
  const [pendingRole, setPendingRole] = useState<Role>("editor");

  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [shareLink, setShareLink] = useState("");
  const [linkError, setLinkError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const [selectedSpaces, setSelectedSpaces] = useState<string[]>(() =>
    SPACES.length > 0 ? [SPACES[0].id] : [],
  );
  const [spaceSearch, setSpaceSearch] = useState("");
  const availableSpaceIds = new Set(SPACES.map((sp) => sp.id));
  const validSelectedSpaces = selectedSpaces.filter((id) =>
    availableSpaceIds.has(id),
  );
  const resolvedSelectedSpaces =
    validSelectedSpaces.length > 0
      ? validSelectedSpaces
      : SPACES.length > 0
        ? [SPACES[0].id]
        : [];

  function toggleSpace(id: string) {
    setSelectedSpaces((prev) => {
      const filtered = prev.filter((value) => availableSpaceIds.has(value));
      const current =
        filtered.length > 0
          ? filtered
          : SPACES.length > 0
            ? [SPACES[0].id]
            : [];
      return current.includes(id)
        ? current.filter((s) => s !== id)
        : [...current, id];
    });
  }
  useEffect(() => {
    inputRef.current?.focus();
  }, []);
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [onClose]);

  function addEmail() {
    const val = emailInput.trim().toLowerCase();
    if (!val) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      setEmailError("Email không hợp lệ");
      return;
    }

    setPending((p) => [...p, val]);
    setEmailInput("");
    setEmailError("");
  }

  function handleKeyDown(ev: React.KeyboardEvent) {
    if (ev.key === "Enter" || ev.key === ",") {
      ev.preventDefault();
      addEmail();
    }
    if (ev.key === "Backspace" && !emailInput && pendingEmails.length > 0)
      setPending((p) => p.slice(0, -1));
  }

  async function handleSend() {
    if (pendingEmails.length === 0) {
      setEmailError("Thêm ít nhất một email");
      return;
    }
    if (resolvedSelectedSpaces.length === 0) {
      setEmailError("Chọn ít nhất một không gian");
      return;
    }

    setSending(true);
    setEmailError("");

    try {
      const res = await fetch("/api/space-invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          emails: pendingEmails,
          spaceIds: resolvedSelectedSpaces,
          role: pendingRole,
        }),
      });
      const payload = (await res.json().catch(() => null)) as {
        error?: string;
        invites?: Array<{ token: string }>;
      } | null;

      if (!res.ok) {
        setEmailError(payload?.error || "Không gửi được lời mời");
        setSending(false);
        return;
      }

      if (payload?.invites?.length && typeof window !== "undefined") {
        const token = payload.invites[0]?.token;
        if (token) {
          setShareLink(
            `${window.location.origin}/space-invitations/accept?token=${token}`,
          );
        }
      }

      setSent(true);
      setPending([]);
      setEmailInput("");
      setTimeout(() => setSent(false), 2500);
    } catch {
      setEmailError("Không gửi được lời mời");
    } finally {
      setSending(false);
    }
  }

  async function copyLink() {
    if (resolvedSelectedSpaces.length === 0) {
      setLinkError("Chọn ít nhất một không gian để tạo link");
      return;
    }

    setLinkError("");

    try {
      const res = await fetch("/api/space-invitations/link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          spaceId: resolvedSelectedSpaces[0],
          role: pendingRole,
        }),
      });
      const payload = (await res.json().catch(() => null)) as {
        error?: string;
        token?: string;
      } | null;

      if (!res.ok || !payload?.token) {
        setLinkError(payload?.error || "Không tạo được link");
        return;
      }

      const link = `${window.location.origin}/space-invitations/accept?token=${payload.token}`;
      setShareLink(link);
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setLinkError("Không tạo được link");
    }
  }

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 500,
          background: "rgba(44,36,22,0.36)",
          backdropFilter: "blur(4px)",
          animation: "mcmFadeIn 0.18s ease forwards",
        }}
      />

      {/* Modal */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 510,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 16,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 510,
            background: C.white,
            borderRadius: 6,
            border: `1px solid rgba(44,36,22,0.10)`,
            boxShadow:
              "0 24px 64px rgba(44,36,22,0.24), 0 8px 20px rgba(44,36,22,0.12)",
            overflow: "hidden",
            pointerEvents: "all",
            animation: `mcmSlideUp 0.28s ${smooth} forwards`,
            maxHeight: "88vh",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: "20px 24px 16px",
              background: C.bgLight,
              borderBottom: `1px solid rgba(44,36,22,0.08)`,
              flexShrink: 0,
            }}
          >
            {/* Color bar */}
            <div style={{ display: "flex", gap: 3, marginBottom: 14 }}>
              {[C.terra, C.mustard, C.olive, C.steel, C.coral].map((c) => (
                <div
                  key={c}
                  style={{ flex: 1, height: 3, borderRadius: 1, background: c }}
                />
              ))}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 4,
                    background: C.terra,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Users style={{ width: 17, height: 17, color: "#fff" }} />
                </div>
                <div>
                  <h2
                    style={{
                      fontFamily: font,
                      fontWeight: 800,
                      fontSize: 18,
                      color: C.ink,
                      letterSpacing: -0.3,
                      margin: 0,
                    }}
                  >
                    Mời thành viên
                  </h2>
                  <p
                    style={{
                      fontFamily: font,
                      fontWeight: 400,
                      fontSize: 12,
                      color: C.muted,
                      margin: "3px 0 0",
                      letterSpacing: 0.2,
                    }}
                  >
                    Cộng tác cùng nhóm trên board này
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 3,
                  border: `1px solid rgba(44,36,22,0.12)`,
                  cursor: "pointer",
                  background: C.white,
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: C.muted,
                  transition: `all 0.15s ${smooth}`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = C.bg;
                  (e.currentTarget as HTMLElement).style.color = C.terra;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = C.white;
                  (e.currentTarget as HTMLElement).style.color = C.muted;
                }}
              >
                <X style={{ width: 14, height: 14 }} />
              </button>
            </div>
          </div>

          {/* Scrollable body */}
          <div style={{ overflowY: "auto", flex: 1 }}>
            {/* Email section */}
            <div style={{ padding: "20px 24px 0" }}>
              <div
                style={{
                  fontFamily: font,
                  fontWeight: 700,
                  fontSize: 10,
                  color: C.muted,
                  letterSpacing: 1.4,
                  textTransform: "uppercase",
                  marginBottom: 9,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <Mail style={{ width: 12, height: 12 }} /> Mời qua email
              </div>

              {/* Email chips input */}
              <div
                onClick={() => inputRef.current?.focus()}
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 5,
                  alignItems: "center",
                  padding: "9px 12px",
                  borderRadius: 4,
                  background: C.bgLight,
                  border: `1.5px solid ${emailFocused ? C.terra : "rgba(44,36,22,0.14)"}`,
                  boxShadow: emailFocused
                    ? `0 0 0 2.5px rgba(217,118,66,0.2)`
                    : "none",
                  transition: "all 0.16s ease",
                  cursor: "text",
                  minHeight: 44,
                }}
              >
                {pendingEmails.map((e) => (
                  <span
                    key={e}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                      padding: "3px 9px",
                      borderRadius: 2,
                      background: C.mustardLight,
                      fontFamily: font,
                      fontWeight: 600,
                      fontSize: 12,
                      color: C.inkMid,
                      border: `1px solid rgba(44,36,22,0.12)`,
                      animation: `mcmChipIn 0.18s ${smooth}`,
                    }}
                  >
                    {e}
                    <button
                      onClick={(ev) => {
                        ev.stopPropagation();
                        setPending((p) => p.filter((x) => x !== e));
                      }}
                      style={{
                        border: "none",
                        background: "none",
                        cursor: "pointer",
                        padding: 0,
                        color: C.muted,
                        display: "flex",
                      }}
                    >
                      <X style={{ width: 10, height: 10 }} />
                    </button>
                  </span>
                ))}
                <input
                  ref={inputRef}
                  value={emailInput}
                  onChange={(e) => {
                    setEmailInput(e.target.value);
                    setEmailError("");
                  }}
                  onFocus={() => setEmailFocused(true)}
                  onBlur={() => setEmailFocused(false)}
                  onKeyDown={handleKeyDown}
                  placeholder={
                    pendingEmails.length === 0
                      ? "Nhập email, nhấn Enter để thêm…"
                      : "Thêm email khác…"
                  }
                  style={{
                    flex: 1,
                    minWidth: 150,
                    border: "none",
                    background: "transparent",
                    outline: "none",
                    fontFamily: font,
                    fontWeight: 500,
                    fontSize: 13,
                    color: C.ink,
                  }}
                />
              </div>

              {emailError && (
                <div
                  style={{
                    fontFamily: font,
                    fontWeight: 600,
                    fontSize: 12,
                    color: C.coral,
                    marginTop: 5,
                    paddingLeft: 2,
                  }}
                >
                  ⚠ {emailError}
                </div>
              )}

              {/* Role + Send */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginTop: 11,
                }}
              >
                <span
                  style={{
                    fontFamily: font,
                    fontWeight: 600,
                    fontSize: 11,
                    color: C.muted,
                    letterSpacing: 0.6,
                    textTransform: "uppercase",
                  }}
                >
                  Vai trò:
                </span>
                <RoleDropdown value={pendingRole} onChange={setPendingRole} />
                <div style={{ marginLeft: "auto" }}>
                  {sent ? (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        padding: "7px 14px",
                        borderRadius: 3,
                        background: "#e8f0ec",
                        fontFamily: font,
                        fontWeight: 700,
                        fontSize: 12,
                        color: C.olive,
                        border: `1px solid rgba(74,124,89,0.20)`,
                        animation: `mcmChipIn 0.2s ${smooth}`,
                      }}
                    >
                      <Check style={{ width: 13, height: 13 }} /> Đã gửi!
                    </div>
                  ) : (
                    <ClayBtn
                      variant="primary"
                      size="sm"
                      onClick={handleSend}
                      disabled={sending || pendingEmails.length === 0}
                    >
                      {sending ? (
                        <>
                          <span
                            style={{
                              animation: "mcmSpin 0.7s linear infinite",
                              display: "inline-block",
                            }}
                          >
                            ✦
                          </span>{" "}
                          Đang gửi…
                        </>
                      ) : (
                        <>
                          <Send style={{ width: 12, height: 12 }} /> Gửi lời mời
                        </>
                      )}
                    </ClayBtn>
                  )}
                </div>
              </div>
            </div>
            {/* Divider */}
            <div
              style={{
                margin: "18px 24px",
                height: 1,
                background: "rgba(44,36,22,0.08)",
              }}
            />

            {/* Space selector */}
            <div style={{ padding: "0 24px" }}>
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
                    color: C.muted,
                    letterSpacing: 1.4,
                    textTransform: "uppercase",
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <Layers style={{ width: 12, height: 12 }} /> Thêm vào không
                  gian
                </div>
                {resolvedSelectedSpaces.length > 0 && (
                  <span
                    style={{
                      padding: "2px 9px",
                      borderRadius: 2,
                      background: C.terraLight,
                      fontFamily: font,
                      fontWeight: 700,
                      fontSize: 10,
                      color: C.terraDark,
                      border: `1px solid rgba(217,118,66,0.22)`,
                      letterSpacing: 0.6,
                    }}
                  >
                    {resolvedSelectedSpaces.length} đã chọn
                  </span>
                )}
              </div>

              {/* Search */}
              <div style={{ position: "relative", marginBottom: 8 }}>
                <Search
                  style={{
                    position: "absolute",
                    left: 10,
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: 13,
                    height: 13,
                    color: C.muted,
                    pointerEvents: "none",
                  }}
                />
                <input
                  value={spaceSearch}
                  onChange={(e) => setSpaceSearch(e.target.value)}
                  placeholder="Tìm không gian…"
                  style={{
                    width: "100%",
                    padding: "8px 10px 8px 32px",
                    background: C.bgLight,
                    border: `1.5px solid rgba(44,36,22,0.13)`,
                    borderRadius: 4,
                    fontFamily: font,
                    fontWeight: 500,
                    fontSize: 12,
                    color: C.ink,
                    outline: "none",
                    boxSizing: "border-box",
                    transition:
                      "border-color 0.15s ease, box-shadow 0.15s ease",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = C.terra;
                    e.currentTarget.style.boxShadow = `0 0 0 2.5px rgba(217,118,66,0.18)`;
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "rgba(44,36,22,0.13)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
                {spaceSearch && (
                  <button
                    onClick={() => setSpaceSearch("")}
                    style={{
                      position: "absolute",
                      right: 8,
                      top: "50%",
                      transform: "translateY(-50%)",
                      border: "none",
                      background: "transparent",
                      cursor: "pointer",
                      color: C.muted,
                      display: "flex",
                      padding: 2,
                    }}
                  >
                    <X style={{ width: 11, height: 11 }} />
                  </button>
                )}
              </div>

              {/* List */}
              {(() => {
                const filtered = SPACES.filter((sp) =>
                  sp.name.toLowerCase().includes(spaceSearch.toLowerCase()),
                );
                return filtered.length > 0 ? (
                  <div
                    style={{ display: "flex", flexDirection: "column", gap: 4 }}
                  >
                    {filtered.map((sp) => (
                      <SpaceOption
                        key={sp.id}
                        space={sp}
                        active={resolvedSelectedSpaces.includes(sp.id)}
                        onToggle={() => toggleSpace(sp.id)}
                      />
                    ))}
                  </div>
                ) : (
                  <div
                    style={{
                      padding: "14px 12px",
                      borderRadius: 4,
                      background: C.bgLight,
                      border: `1px dashed rgba(44,36,22,0.14)`,
                      textAlign: "center",
                      fontFamily: font,
                      fontWeight: 500,
                      fontSize: 12,
                      color: C.muted,
                    }}
                  >
                    Không tìm thấy không gian nào
                  </div>
                );
              })()}

              {resolvedSelectedSpaces.length === 0 && (
                <p
                  style={{
                    fontFamily: font,
                    fontWeight: 400,
                    fontSize: 11,
                    color: C.coral,
                    marginTop: 7,
                    letterSpacing: 0.2,
                  }}
                >
                  ⚠ Chọn ít nhất một không gian để thêm thành viên
                </p>
              )}
            </div>

            {/* Divider */}
            <div
              style={{
                margin: "18px 24px",
                height: 1,
                background: "rgba(44,36,22,0.08)",
              }}
            />

            {/* Copy link */}
            <div style={{ padding: "0 24px" }}>
              <div
                style={{
                  fontFamily: font,
                  fontWeight: 700,
                  fontSize: 10,
                  color: C.muted,
                  letterSpacing: 1.4,
                  textTransform: "uppercase",
                  marginBottom: 9,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <Link2 style={{ width: 12, height: 12 }} /> Chia sẻ qua link
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  padding: "10px 12px",
                  borderRadius: 4,
                  background: C.bgLight,
                  border: `1px solid rgba(44,36,22,0.10)`,
                }}
              >
                <Link2
                  style={{
                    width: 14,
                    height: 14,
                    color: C.muted,
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    flex: 1,
                    fontFamily: font,
                    fontWeight: 400,
                    fontSize: 12,
                    color: C.inkLight,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {shareLink || "Chua co link moi"}
                </span>
                <button
                  onClick={copyLink}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                    padding: "5px 12px",
                    border: `1px solid rgba(44,36,22,0.14)`,
                    borderRadius: 3,
                    cursor: "pointer",
                    background: copied ? "#e8f0ec" : C.white,
                    fontFamily: font,
                    fontWeight: 700,
                    fontSize: 11,
                    color: copied ? C.olive : C.inkMid,
                    letterSpacing: 0.4,
                    textTransform: "uppercase",
                    transition: `all 0.16s ${smooth}`,
                    flexShrink: 0,
                  }}
                >
                  {copied ? (
                    <>
                      <Check style={{ width: 11, height: 11 }} /> Đã sao chép
                    </>
                  ) : (
                    <>
                      <Copy style={{ width: 11, height: 11 }} /> Sao chép
                    </>
                  )}
                </button>
              </div>
              {linkError && (
                <p
                  style={{
                    fontFamily: font,
                    fontWeight: 600,
                    fontSize: 11,
                    color: C.coral,
                    marginTop: 7,
                    letterSpacing: 0.2,
                  }}
                >
                  ⚠ {linkError}
                </p>
              )}
              <p
                style={{
                  fontFamily: font,
                  fontWeight: 400,
                  fontSize: 11,
                  color: C.muted,
                  marginTop: 7,
                  letterSpacing: 0.2,
                }}
              >
                🔒 Link hết hạn sau 7 ngày · Vai trò theo lựa chọn hiện tại
              </p>
            </div>

            {/* Divider */}
            <div
              style={{
                margin: "18px 24px",
                height: 1,
                background: "rgba(44,36,22,0.08)",
              }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes mcmFadeIn  { from { opacity: 0; } to { opacity: 1; } }
        @keyframes mcmSlideUp { from { opacity: 0; transform: translateY(20px) scale(0.97); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes mcmDropIn  { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes mcmChipIn  { from { opacity: 0; transform: scale(0.85); } to { opacity: 1; transform: scale(1); } }
        @keyframes mcmSpin    { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </>
  );
}
/* ─── SpaceOption ────────────────────────────────────────────────────────── */
function SpaceOption({
  space,
  active,
  onToggle,
}: {
  space: Space;
  active: boolean;
  onToggle: () => void;
}) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onToggle}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 11,
        padding: "9px 12px",
        borderRadius: 4,
        border: "none",
        cursor: "pointer",
        textAlign: "left",
        width: "100%",
        background: active
          ? `color-mix(in srgb, ${space.color} 10%, ${C.bgLight} 90%)`
          : hov
            ? C.bgLight
            : "transparent",
        outline: active
          ? `1.5px solid color-mix(in srgb, ${space.color} 40%, transparent 60%)`
          : "1.5px solid transparent",
        transition: `all 0.14s ${smooth}`,
      }}
    >
      {/* Checkbox */}
      <div
        style={{
          width: 17,
          height: 17,
          borderRadius: 3,
          flexShrink: 0,
          border: `2px solid ${active ? space.color : "rgba(44,36,22,0.22)"}`,
          background: active ? space.color : "transparent",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: `all 0.14s ${smooth}`,
        }}
      >
        {active && (
          <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
            <path
              d="M1 3.5L3.2 5.8L8 1"
              stroke="#fff"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>

      {/* Icon badge */}
      <div
        style={{
          width: 28,
          height: 28,
          borderRadius: 4,
          flexShrink: 0,
          background: active ? space.color : "rgba(44,36,22,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 12,
          color: active ? "#fff" : C.inkMid,
          transition: `all 0.14s ${smooth}`,
        }}
      >
        {space.icon}
      </div>

      {/* Name */}

      <span
        style={{
          fontFamily: font,
          fontWeight: active ? 700 : 500,
          fontSize: 13,
          color: active ? C.ink : C.inkMid,
          flex: 1,
          transition: `all 0.14s ${smooth}`,
        }}
      >
        {space.name}
      </span>

      {active && (
        <span
          style={{
            padding: "2px 8px",
            borderRadius: 2,
            fontSize: 10,
            background: space.color,
            color: "#fff",
            fontFamily: font,
            fontWeight: 700,
            letterSpacing: 0.4,
          }}
        >
          ✓
        </span>
      )}
    </button>
  );
}
