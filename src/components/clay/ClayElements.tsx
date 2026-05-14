"use client";

import Link from "next/link";
import { useState } from "react";
import { C } from "@/components/clay/color";

/* ─── MCM Color System ───────────────────────────────────────────────────────
   Mid-Century Modern palette — warm, earthy, optimistic.
   Primary accents: terracotta, mustard, olive, steel blue, coral.
──────────────────────────────────────────────────────────────────────────── */

/* ─── Shadow presets ─────────────────────────────────────────────────────── */
export const shadows = {
  card: "0 2px 14px rgba(44,36,22,0.09), 0 1px 4px rgba(44,36,22,0.06)",
  cardHover: "0 8px 32px rgba(44,36,22,0.14), 0 3px 10px rgba(44,36,22,0.08)",
  nav: "0 2px 16px rgba(44,36,22,0.10), 0 1px 4px rgba(44,36,22,0.06)",
  btn: "0 3px 10px rgba(44,36,22,0.22), 0 1px 3px rgba(44,36,22,0.12)",
  btnHover: "0 6px 22px rgba(44,36,22,0.28), 0 2px 8px rgba(44,36,22,0.14)",
  btnPress:
    "0 1px 4px rgba(44,36,22,0.18), inset 0 2px 4px rgba(44,36,22,0.14)",
  input: "0 1px 4px rgba(44,36,22,0.06)",
  inputFocus:
    "0 0 0 2.5px rgba(217,118,66,0.32), 0 1px 4px rgba(44,36,22,0.06)",
  badge: "0 2px 8px rgba(44,36,22,0.10)",
  iconBlob:
    "0 2px 8px rgba(44,36,22,0.10), inset 0 1px 2px rgba(255,255,255,0.6)",
  sidebar: "2px 0 20px rgba(44,36,22,0.18)",
};

const smooth = "cubic-bezier(0.4, 0, 0.2, 1)";
const ease = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";

/* ─── MCMButton ──────────────────────────────────────────────────────────── */
interface ClayBtnProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  variant?: "primary" | "white" | "pink" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit";
  fullWidth?: boolean;
  style?: React.CSSProperties;
}

export function ClayBtn({
  children,
  onClick,
  href,
  target,
  rel,
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
  type = "button",
  fullWidth,
  style = {},
}: ClayBtnProps) {
  const [pressed, setPressed] = useState(false);
  const [hovered, setHovered] = useState(false);

  const variantStyles = {
    primary: {
      bg: C.terra,
      bgHover: C.terraDark,
      text: "#fff",
      border: "none",
    },
    pink: {
      bg: C.coral,
      bgHover: "#c95956",
      text: "#fff",
      border: "none",
    },
    white: {
      bg: C.white,
      bgHover: C.bgLight,
      text: C.ink,
      border: `1.5px solid rgba(44,36,22,0.22)`,
    },
    ghost: {
      bg: "transparent",
      bgHover: `rgba(217,118,66,0.08)`,
      text: C.terra,
      border: `1.5px solid ${C.terra}`,
    },
  };

  const sizeStyles = {
    sm: {
      padding: "7px 16px",
      fontSize: 12,
      borderRadius: 4,
      letterSpacing: 0.8,
    },
    md: {
      padding: "11px 22px",
      fontSize: 13,
      borderRadius: 4,
      letterSpacing: 0.8,
    },
    lg: {
      padding: "14px 30px",
      fontSize: 14,
      borderRadius: 4,
      letterSpacing: 1.0,
    },
  };

  const vs = variantStyles[variant];
  const ss = sizeStyles[size];

  const bg = pressed || hovered ? vs.bgHover : vs.bg;
  const shadow = pressed
    ? shadows.btnPress
    : hovered
      ? shadows.btnHover
      : shadows.btn;
  const translateY = pressed ? "1px" : hovered ? "-2px" : "0";
  const buttonStyle: React.CSSProperties = {
    background: bg,
    color: vs.text,
    border: vs.border ?? "none",
    boxShadow: shadow,
    transform: `translateY(${translateY})`,
    transition: `all 0.18s ${smooth}`,
    borderRadius: ss.borderRadius,
    padding: ss.padding,
    fontSize: ss.fontSize,
    fontFamily: "var(--font-mcm)",
    fontWeight: 700,
    letterSpacing: ss.letterSpacing,
    textTransform: "uppercase",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.55 : 1,
    width: fullWidth ? "100%" : undefined,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    textDecoration: "none",
    pointerEvents: disabled ? "none" : undefined,
    ...style,
  };

  if (href) {
    return (
      <Link
        href={href}
        target={target}
        rel={rel}
        aria-disabled={disabled}
        tabIndex={disabled ? -1 : 0}
        onClick={(event) => {
          if (disabled) {
            event.preventDefault();
            return;
          }
          onClick?.();
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false);
          setPressed(false);
        }}
        onMouseDown={() => setPressed(true)}
        onMouseUp={() => setPressed(false)}
        style={buttonStyle}
        className={className}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setPressed(false);
      }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      style={buttonStyle}
      className={className}
    >
      {children}
    </button>
  );
}

/* ─── MCMCard ────────────────────────────────────────────────────────────── */
interface ClayCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  hover?: boolean;
  onClick?: () => void;
  padding?: string;
  radius?: number;
  color?: string;
}

export function ClayCard({
  children,
  className = "",
  style = {},
  hover = false,
  onClick,
  padding = "28px",
  radius = 8,
  color = C.white,
}: ClayCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => hover && setHovered(true)}
      onMouseLeave={() => hover && setHovered(false)}
      style={{
        background: color,
        borderRadius: radius,
        padding,
        border: `1px solid rgba(44,36,22,0.09)`,
        boxShadow: hovered && hover ? shadows.cardHover : shadows.card,
        transform: hovered && hover ? "translateY(-4px)" : "translateY(0)",
        transition: `all 0.22s ${ease}`,
        cursor: onClick ? "pointer" : undefined,
        ...style,
      }}
      className={className}
    >
      {children}
    </div>
  );
}

/* ─── MCMInput ───────────────────────────────────────────────────────────── */
interface ClayInputProps {
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  id?: string;
  rightElement?: React.ReactNode;
}

export function ClayInput({
  type = "text",
  placeholder,
  value,
  onChange,
  label,
  id,
  rightElement,
}: ClayInputProps) {
  const [focused, setFocused] = useState(false);

  return (
    <div>
      {label && (
        <label
          htmlFor={id}
          style={{
            display: "block",
            marginBottom: 8,
            fontSize: 11,
            fontWeight: 700,
            color: C.inkMid,
            fontFamily: "var(--font-mcm)",
            letterSpacing: 1.2,
            textTransform: "uppercase",
          }}
        >
          {label}
        </label>
      )}
      <div style={{ position: "relative" }}>
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: "100%",
            padding: "12px 16px",
            paddingRight: rightElement ? 48 : 16,
            background: C.bgLight,
            border: `1.5px solid ${focused ? C.terra : "rgba(44,36,22,0.15)"}`,
            borderRadius: 4,
            fontSize: 14,
            fontFamily: "var(--font-mcm)",
            fontWeight: 500,
            color: C.ink,
            boxShadow: focused ? shadows.inputFocus : shadows.input,
            outline: "none",
            transition: "all 0.18s ease",
            boxSizing: "border-box",
          }}
        />
        {rightElement && (
          <div
            style={{
              position: "absolute",
              right: 12,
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

/* ─── MCM Atomic Background ──────────────────────────────────────────────── */
export function ClayBg() {
  const starburstLines = Array.from({ length: 20 }, (_, i) => {
    const angle = (i * Math.PI) / 10;
    return {
      x: (Math.cos(angle) * 220).toFixed(6),
      y: (Math.sin(angle) * 220).toFixed(6),
      strokeWidth: i % 2 === 0 ? 2.5 : 1.2,
    };
  });

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        zIndex: 0,
      }}
    >
      {/* Warm base */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(155deg, ${C.bgLight} 0%, ${C.bg} 55%, #edd9c0 100%)`,
        }}
      />

      {/* Starburst — top right */}
      <svg
        style={{ position: "absolute", top: -80, right: -80, opacity: 0.06 }}
        width="480"
        height="480"
        viewBox="0 0 480 480"
        fill="none"
      >
        <g transform="translate(240,240)">
          {starburstLines.map((line, i) => (
            <line
              key={i}
              x1="0"
              y1="0"
              x2={line.x}
              y2={line.y}
              stroke={C.terra}
              strokeWidth={line.strokeWidth}
            />
          ))}
          <circle cx="0" cy="0" r="18" fill={C.terra} />
          <circle
            cx="0"
            cy="0"
            r="70"
            fill="none"
            stroke={C.terra}
            strokeWidth="2"
          />
          <circle
            cx="0"
            cy="0"
            r="140"
            fill="none"
            stroke={C.terra}
            strokeWidth="1.2"
          />
          <circle
            cx="0"
            cy="0"
            r="210"
            fill="none"
            stroke={C.terra}
            strokeWidth="0.7"
          />
        </g>
      </svg>

      {/* Atomic orbital — bottom left */}
      <svg
        style={{ position: "absolute", bottom: -100, left: -60, opacity: 0.05 }}
        width="440"
        height="440"
        viewBox="0 0 440 440"
        fill="none"
      >
        <ellipse
          cx="220"
          cy="220"
          rx="180"
          ry="80"
          stroke={C.olive}
          strokeWidth="2"
          transform="rotate(30 220 220)"
        />
        <ellipse
          cx="220"
          cy="220"
          rx="180"
          ry="80"
          stroke={C.olive}
          strokeWidth="2"
          transform="rotate(90 220 220)"
        />
        <ellipse
          cx="220"
          cy="220"
          rx="180"
          ry="80"
          stroke={C.olive}
          strokeWidth="2"
          transform="rotate(150 220 220)"
        />
        <circle cx="220" cy="220" r="22" fill={C.olive} />
        <circle cx="220" cy="60" r="10" fill={C.mustard} />
        <circle cx="375" cy="310" r="8" fill={C.terra} />
        <circle cx="65" cy="310" r="8" fill={C.steel} />
      </svg>

      {/* Geometric triangle accent — mid right */}
      <svg
        style={{ position: "absolute", top: "38%", right: -30, opacity: 0.04 }}
        width="260"
        height="260"
        viewBox="0 0 260 260"
        fill="none"
      >
        <polygon points="130,10 250,250 10,250" fill={C.mustard} />
        <polygon
          points="130,55 210,210 50,210"
          fill="none"
          stroke={C.terra}
          strokeWidth="2"
        />
      </svg>

      {/* Small dots pattern — top left */}
      <svg
        style={{ position: "absolute", top: 80, left: 60, opacity: 0.07 }}
        width="200"
        height="200"
        viewBox="0 0 200 200"
      >
        {Array.from({ length: 5 }).map((_, row) =>
          Array.from({ length: 5 }).map((_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={20 + col * 40}
              cy={20 + row * 40}
              r={row % 2 === col % 2 ? 4 : 2.5}
              fill={C.walnut}
            />
          )),
        )}
      </svg>

      {/* Kidney/blob shape — center */}
      <svg
        style={{
          position: "absolute",
          bottom: "20%",
          right: "15%",
          opacity: 0.04,
        }}
        width="200"
        height="150"
        viewBox="0 0 200 150"
      >
        <path
          d="M 40 75 C 30 30, 80 10, 120 40 C 160 70, 180 40, 175 80 C 170 120, 130 130, 90 120 C 50 110, 50 120, 40 75 Z"
          fill={C.steel}
        />
      </svg>
    </div>
  );
}
