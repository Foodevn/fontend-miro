"use client";

import { useState, useEffect, useRef } from "react";
import { X, Plus, Sparkles } from "lucide-react";
import { ClayBtn, shadows } from "@/components/clay/ClayElements";
import { C } from "@/components/clay/color";
import { Space } from "@/type/Space";

const font = "var(--font-mcm)";
const ease = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";

const TEMPLATES = [
  {
    id: "blank",
    name: "Board trống",
    color: "#ede8e0",
    emoji: null,
    blank: true,
  },
  {
    id: "ai",
    name: "AI Playground",
    color: "#e8f0ec",
    emoji: "🤖",
    blank: false,
  },
  {
    id: "retro",
    name: "Hồi cố 4L",
    color: "#f5e0d4",
    emoji: "✨",
    blank: false,
  },
  {
    id: "flow",
    name: "Sơ đồ luồng",
    color: "#dce8ec",
    emoji: "📊",
    blank: false,
  },
  {
    id: "todo",
    name: "Việc cần làm",
    color: "#f5ecda",
    emoji: "✅",
    blank: false,
  },
  {
    id: "roadmap",
    name: "Lộ trình",
    color: "#f0dce0",
    emoji: "🗺️",
    blank: false,
  },
];

interface Props {
  onClose: () => void;
  onConfirm: (name: string, templateId: string, spaceId: string) => void;
  availableSpaces?: Space[];
}

export function CreateBoardModal({
  onClose,
  onConfirm,
  availableSpaces = [],
}: Props) {
  const [name, setName] = useState("");
  const [selected, setSelected] = useState("blank");
  const [selectedSpace, setSelectedSpace] = useState(
    availableSpaces.length > 0 ? availableSpaces[0].id : "",
  );
  const [visible, setVisible] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
    setTimeout(() => inputRef.current?.focus(), 180);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setVisible(false);
        setTimeout(onClose, 200);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    if (availableSpaces.length > 0 && !selectedSpace) {
      requestAnimationFrame(() => setSelectedSpace(availableSpaces[0].id));
    }
  }, [availableSpaces, selectedSpace]);

  function handleClose() {
    setVisible(false);
    setTimeout(onClose, 200);
  }

  function handleConfirm() {
    const boardName = name.trim() || "Board không tên";
    onConfirm(boardName, selected, selectedSpace);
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
      {/* Modal panel */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: 560,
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
            {/* MCM starburst accent */}
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 4,
                background: `linear-gradient(135deg, ${C.terra}, ${C.mustard})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                {Array.from({ length: 8 }).map((_, i) => (
                  <line
                    key={i}
                    x1="8"
                    y1="8"
                    x2={8 + Math.cos((i * Math.PI) / 4) * 7}
                    y2={8 + Math.sin((i * Math.PI) / 4) * 7}
                    stroke="#fff"
                    strokeWidth={i % 2 === 0 ? 1.6 : 0.9}
                    strokeLinecap="round"
                  />
                ))}
                <circle cx="8" cy="8" r="2.5" fill="#fff" />
              </svg>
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
              Tạo board mới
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

        {/* ── Divider ── */}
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
            gap: 22,
          }}
        >
          {/* Board name */}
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
              Tên board
            </label>
            <NameInput
              inputReff={inputRef}
              value={name}
              onChange={setName}
              onEnter={handleConfirm}
            />
          </div>

          {/* Template chooser */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                marginBottom: 12,
              }}
            >
              <span
                style={{
                  fontFamily: font,
                  fontWeight: 700,
                  fontSize: 10,
                  color: C.inkMid,
                  letterSpacing: 1.4,
                  textTransform: "uppercase",
                }}
              >
                Bắt đầu từ
              </span>
              <div
                style={{
                  flex: 1,
                  height: 1,
                  background: "rgba(44,36,22,0.07)",
                }}
              />
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 10,
              }}
            >
              {TEMPLATES.map((tpl) => (
                <TemplateOption
                  key={tpl.id}
                  tpl={tpl}
                  active={selected === tpl.id}
                  onSelect={() => setSelected(tpl.id)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ── Footer ── */}
        <div
          style={{
            padding: "0 24px 22px",
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div style={{ marginRight: "auto", minWidth: 220 }}>
            <label
              style={{
                display: "block",
                marginBottom: 6,
                fontFamily: font,
                fontWeight: 700,
                fontSize: 10,
                color: C.inkMid,
                letterSpacing: 1.4,
                textTransform: "uppercase",
              }}
            >
              Chọn không gian
            </label>
            <select
              value={selectedSpace}
              onChange={(e) => setSelectedSpace(e.target.value)}
              style={{
                width: "100%",
                padding: "8px 10px",
                borderRadius: 6,
                border: `1px solid rgba(44,36,22,0.10)`,
                background: C.white,
                fontFamily: font,
                fontWeight: 500,
                fontSize: 13,
                color: C.inkMid,
              }}
            >
              {availableSpaces.length === 0 && (
                <option value="">(Không có không gian hợp lệ)</option>
              )}
              {availableSpaces.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
          <ClayBtn variant="ghost" size="sm" onClick={handleClose}>
            Hủy
          </ClayBtn>
          <ClayBtn variant="primary" size="sm" onClick={handleConfirm}>
            <Plus style={{ width: 13, height: 13 }} />
            Tạo board
          </ClayBtn>
        </div>
      </div>
    </div>
  );
}

/* ─── Name Input ─────────────────────────────────────────────────────────── */
function NameInput({
  inputReff,
  value,
  onChange,
  onEnter,
}: {
  inputReff: React.RefObject<HTMLInputElement | null>;
  value: string;
  onChange: (v: string) => void;
  onEnter: () => void;
}) {
  const [focused, setFocused] = useState(false);

  return (
    <input
      ref={inputReff}
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onKeyDown={(e) => {
        if (e.key === "Enter") onEnter();
      }}
      placeholder="Ví dụ: Sprint Q2, UX Research, Roadmap 2026…"
      style={{
        width: "100%",
        padding: "11px 14px",
        background: C.bgLight,
        border: `1.5px solid ${focused ? C.terra : "rgba(44,36,22,0.14)"}`,
        borderRadius: 4,
        fontFamily: font,
        fontWeight: 500,
        fontSize: 13,
        color: C.ink,
        outline: "none",
        boxShadow: focused ? shadows.inputFocus : shadows.input,
        transition: "all 0.18s ease",
        boxSizing: "border-box",
      }}
    />
  );
}

/* ─── Template Option Card ───────────────────────────────────────────────── */
function TemplateOption({
  tpl,
  active,
  onSelect,
}: {
  tpl: (typeof TEMPLATES)[0];
  active: boolean;
  onSelect: () => void;
}) {
  const [hov, setHov] = useState(false);

  return (
    <button
      onClick={onSelect}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        border: `2px solid ${active ? C.terra : hov ? "rgba(217,118,66,0.3)" : "rgba(44,36,22,0.10)"}`,
        borderRadius: 6,
        padding: 0,
        background: "transparent",
        cursor: "pointer",
        textAlign: "left",
        overflow: "hidden",
        boxShadow: active
          ? `0 0 0 2px ${C.terraLight}`
          : hov
            ? shadows.card
            : "none",
        transform: hov && !active ? "translateY(-2px)" : "none",
        transition: `all 0.16s ${ease}`,
        position: "relative",
      }}
    >
      {/* Preview area */}
      <div
        style={{
          height: 64,
          background: active
            ? `color-mix(in srgb, ${tpl.color} 80%, ${C.terra} 20%)`
            : hov
              ? `color-mix(in srgb, ${tpl.color} 90%, ${C.terra} 10%)`
              : tpl.color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 24,
          transition: `background 0.18s ease`,
          borderBottom: `1px solid rgba(44,36,22,0.07)`,
        }}
      >
        {tpl.blank ? (
          <Plus style={{ width: 18, height: 18, color: C.muted }} />
        ) : (
          tpl.emoji
        )}
      </div>

      {/* Label */}
      <div
        style={{
          padding: "7px 9px",
          background: active ? "#fff8f4" : C.white,
          display: "flex",
          alignItems: "center",
          gap: 4,
          transition: "background 0.16s ease",
        }}
      >
        {!tpl.blank && (
          <Sparkles
            style={{
              width: 9,
              height: 9,
              color: active ? C.terra : C.muted,
              flexShrink: 0,
            }}
          />
        )}
        <span
          style={{
            fontFamily: font,
            fontWeight: active ? 700 : 600,
            fontSize: 11,
            color: active ? C.terra : C.inkMid,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            transition: "color 0.16s ease",
          }}
        >
          {tpl.name}
        </span>
      </div>

      {/* Active checkmark */}
      {active && (
        <div
          style={{
            position: "absolute",
            top: 6,
            right: 6,
            width: 18,
            height: 18,
            borderRadius: "50%",
            background: C.terra,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 2px 6px rgba(44,36,22,0.20)",
          }}
        >
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path
              d="M1 4L3.5 6.5L9 1"
              stroke="#fff"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </button>
  );
}
