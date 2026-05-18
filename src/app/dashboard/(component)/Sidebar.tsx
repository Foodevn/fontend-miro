"use client";

import {
  Search,
  Home,
  Clock,
  Star,
  Plus,
  Edit,
  Trash,
  Settings,
  ArrowLeft,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { C } from "@/components/clay/color";
import { shadows } from "@/components/clay/ClayElements";
import { NavItem } from "./NavItem";

const font = "var(--font-mcm)";

export type Space = {
  id: string;
  name: string;
  color?: string;
  icon?: string;
  slug?: string;
};

const SPACE_ICONS = ["◆", "◉", "▲", "⬡", "◈", "★", "⬤", "▪"];

interface SidebarProps {
  spaces: Space[];
  selectedSpace: Space | null;
  searchVal: string;
  searchFoc: boolean;
  activeNav: string;
  onSearchChange: (value: string) => void;
  onSearchFocus: (focused: boolean) => void;
  onNavChange: (nav: string) => void;
  onSpaceOpen: () => void;
  onSpaceSelect: (spaceId: string) => void;
  onRenameSpace: (spaceId: string) => void;
  onDeleteSpace: (spaceId: string) => void;
  onLogout: () => void;
}

export function Sidebar({
  spaces,
  selectedSpace,
  searchVal,
  searchFoc,
  activeNav,
  onSearchChange,
  onSearchFocus,
  onNavChange,
  onSpaceOpen,
  onSpaceSelect,
  onRenameSpace,
  onDeleteSpace,
  onLogout,
}: SidebarProps) {
  const router = useRouter();

  return (
    <aside
      style={{
        width: 236,
        flexShrink: 0,
        height: "100vh",
        background: C.sidebar,
        boxShadow: shadows.sidebar,
        display: "flex",
        flexDirection: "column",
        overflowY: "auto",
        position: "relative",
        zIndex: 10,
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "20px 16px 14px",
          borderBottom: `1px solid rgba(232,213,192,0.08)`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 14,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 4,
                background: C.mustard,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: font,
                fontWeight: 800,
                fontSize: 15,
                color: C.ink,
              }}
            >
              S
            </div>
            <div>
              <div
                style={{
                  fontFamily: font,
                  fontWeight: 700,
                  fontSize: 13,
                  color: C.sidebarText,
                  letterSpacing: 0.2,
                }}
              >
                Startup Inc.
              </div>
              <div
                style={{
                  fontFamily: font,
                  fontWeight: 400,
                  fontSize: 10,
                  color: C.sidebarMuted,
                  letterSpacing: 0.5,
                  textTransform: "uppercase",
                }}
              >
                xin chào
              </div>
            </div>
          </div>
          <button
            style={{
              width: 26,
              height: 26,
              borderRadius: 3,
              border: "none",
              cursor: "pointer",
              background: "rgba(232,213,192,0.10)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: C.sidebarMuted,
            }}
            onClick={onSpaceOpen}
          >
            <Plus style={{ width: 13, height: 13 }} />
          </button>
        </div>

        {/* Search */}
        <div style={{ position: "relative" }}>
          <Search
            style={{
              position: "absolute",
              left: 10,
              top: "50%",
              transform: "translateY(-50%)",
              width: 13,
              height: 13,
              color: C.sidebarMuted,
            }}
          />
          <input
            value={searchVal}
            onChange={(e) => onSearchChange(e.target.value)}
            onFocus={() => onSearchFocus(true)}
            onBlur={() => onSearchFocus(false)}
            placeholder="Tìm kiếm boards..."
            style={{
              width: "100%",
              padding: "8px 10px 8px 30px",
              background: "rgba(232,213,192,0.10)",
              border: `1px solid ${searchFoc ? "rgba(217,118,66,0.5)" : "rgba(232,213,192,0.12)"}`,
              borderRadius: 3,
              fontFamily: font,
              fontWeight: 400,
              fontSize: 12,
              color: C.sidebarText,
              outline: "none",
              boxSizing: "border-box",
              transition: "border-color 0.15s ease",
            }}
          />
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        style={{
          padding: "12px 8px 8px",
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <NavItem
          icon={<Home style={{ width: 14, height: 14 }} />}
          label="Trang chủ"
          active={activeNav === "home"}
          onClick={() => onNavChange("home")}
        />
        <NavItem
          icon={<Clock style={{ width: 14, height: 14 }} />}
          label="Gần đây"
          active={activeNav === "recent"}
          onClick={() => onNavChange("recent")}
        />
        <NavItem
          icon={<Star style={{ width: 14, height: 14 }} />}
          label="Đã đánh dấu"
          active={activeNav === "starred"}
          onClick={() => onNavChange("starred")}
        />
      </nav>

      {/* Spaces Section */}
      <div
        style={{
          padding: "16px 14px 8px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span
          style={{
            fontFamily: font,
            fontWeight: 700,
            fontSize: 10,
            color: C.sidebarMuted,
            letterSpacing: 1.4,
            textTransform: "uppercase",
          }}
        >
          Không gian
        </span>
        <button
          style={{
            width: 22,
            height: 22,
            borderRadius: 3,
            border: "none",
            cursor: "pointer",
            background: "rgba(232,213,192,0.10)",
            color: C.sidebarMuted,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          onClick={onSpaceOpen}
        >
          <Plus style={{ width: 11, height: 11 }} />
        </button>
      </div>

      {/* Spaces List */}
      <div style={{ padding: "0 8px" }}>
        {spaces.map((s) => (
          <div
            key={s.id}
            style={{ display: "flex", alignItems: "center", gap: 8 }}
          >
            <div style={{ flex: 1 }}>
              <NavItem
                icon={
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: 2,
                      background: s.color || C.terra,
                      color: C.white,
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 9,
                      lineHeight: 1,
                      fontWeight: 700,
                    }}
                  >
                    <span style={{ transform: "translateY(-0.5px)" }}>
                      {s.icon || "■"}
                    </span>
                  </div>
                }
                label={s.name}
                active={selectedSpace?.id === s.id}
                onClick={() => onSpaceSelect(s.id)}
              />
            </div>
            <div style={{ display: "flex", gap: 6, paddingRight: 6 }}>
              <button
                title="Đổi tên"
                onClick={() => onRenameSpace(s.id)}
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 3,
                  border: "none",
                  cursor: "pointer",
                  background: "transparent",
                  color: C.sidebarMuted,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Edit style={{ width: 12, height: 12 }} />
              </button>
              <button
                title="Xóa"
                onClick={() => onDeleteSpace(s.id)}
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 3,
                  border: "none",
                  cursor: "pointer",
                  background: "transparent",
                  color: C.coral,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Trash style={{ width: 12, height: 12 }} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div
        style={{
          marginTop: "auto",
          padding: "14px 12px",
          borderTop: `1px solid rgba(232,213,192,0.08)`,
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        <button
          onClick={() => router.push("/profile")}
          style={{
            width: "100%",
            padding: "8px 12px",
            borderRadius: 3,
            border: "none",
            cursor: "pointer",
            background: "rgba(232,213,192,0.06)",
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontFamily: font,
            fontWeight: 500,
            fontSize: 12,
            color: C.sidebarMuted,
            letterSpacing: 0.3,
          }}
        >
          <Settings style={{ width: 13, height: 13 }} /> Cài đặt
        </button>
        <button
          onClick={() => router.push("/")}
          style={{
            width: "100%",
            padding: "8px 12px",
            borderRadius: 3,
            border: "none",
            cursor: "pointer",
            background: "rgba(232,213,192,0.06)",
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontFamily: font,
            fontWeight: 500,
            fontSize: 12,
            color: C.sidebarMuted,
            letterSpacing: 0.3,
          }}
        >
          <ArrowLeft style={{ width: 13, height: 13 }} /> Trang chủ
        </button>
      </div>
    </aside>
  );
}
