"use client";
import {
  Search,
  Home,
  Clock,
  Star,
  Plus,
  Bell,
  Users,
  Grid3x3,
  List,
  ArrowLeft,
  Settings,
} from "lucide-react";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ClayBtn, shadows } from "@/components/clay/ClayElements";
import { FloatingToast } from "@/components/clay/FloatingToast";
import { InviteModal } from "./(component)/InviteModal";
import { C } from "@/components/clay/color";
import { BoardRow } from "./(component)/BoardRow";
import { IconBtn } from "./(component)/IconBtn";
import { BoardGridCard } from "./(component)/BoardGridCard";
import { NavItem } from "./(component)/NavItem";
import { CreateBoardModal } from "./(component)/CreateBoardModal";
import { CreateSpaceModal } from "./(component)/CreateSpaceModal";
import { createClient } from "@/utils/supabase/client";
/* ─── Constants ──────────────────────────────────────────────────────────── */
const font = "var(--font-mcm)";

const supabase = createClient();

const boards = [
  {
    name: "Chưa đặt tên",
    emoji: "▪",
    modifier: "Hoàng Phúc",
    date: "Hôm nay",
    owner: "Hoàng Phúc",
    color: C.mustard,
  },
  {
    name: "AI Playground",
    emoji: "⬡",
    modifier: "Hoàng Phúc",
    date: "Hôm nay",
    owner: "Hoàng Phúc",
    color: C.olive,
  },
  {
    name: "Sprint Roadmap Q2",
    emoji: "◉",
    modifier: "Alice",
    date: "Hôm qua",
    owner: "Alice",
    color: C.steel,
  },
  {
    name: "UX Research Notes",
    emoji: "◈",
    modifier: "Bob",
    date: "3 ngày trước",
    owner: "Bob",
    color: C.coral,
  },
];

/* ─── Main Dashboard ─────────────────────────────────────────────────────── */
export default function Dashboard() {
  const router = useRouter();
  const logoutTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [view, setView] = useState<"grid" | "list">("list");
  const [searchVal, setSearchVal] = useState("");
  const [searchFoc, setSearchFoc] = useState(false);
  const [activeNav, setActiveNav] = useState("home");
  const [avatarMenu, setAvatarMenu] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [spaceOpen, setSpaceOpen] = useState(false);
  const [toast, setToast] = useState<{
    show: boolean;
    message: string;
    tone: "success" | "error" | "info";
  }>({
    show: false,
    message: "",
    tone: "success",
  });

  const showToast = (
    message: string,
    tone: "success" | "error" | "info" = "success",
  ) => {
    setToast({ show: true, message, tone });
    if (logoutTimer.current) {
      clearTimeout(logoutTimer.current);
    }
    logoutTimer.current = setTimeout(() => {
      setToast((current) => ({ ...current, show: false }));
    }, 2400);
  };

  const handleLogout = async () => {
    setAvatarMenu(false);
    const { error } = await supabase.auth.signOut();

    if (error) {
      showToast(error.message, "error");
      return;
    }

    router.replace("/login?toast=logout-success");
  };
  return (
    <div
      style={{
        userSelect: "none",
        display: "flex",
        height: "100vh",
        background: C.bg,
        fontFamily: font,
        overflow: "hidden",
      }}
    >
      {/* ── Sidebar ── */}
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
        {/* Workspace header */}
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
              onChange={(e) => setSearchVal(e.target.value)}
              onFocus={() => setSearchFoc(true)}
              onBlur={() => setSearchFoc(false)}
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

        {/* Navigation */}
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
            onClick={() => setActiveNav("home")}
          />
          <NavItem
            icon={<Clock style={{ width: 14, height: 14 }} />}
            label="Gần đây"
            active={activeNav === "recent"}
            onClick={() => setActiveNav("recent")}
          />
          <NavItem
            icon={<Star style={{ width: 14, height: 14 }} />}
            label="Đã đánh dấu"
            active={activeNav === "starred"}
            onClick={() => setActiveNav("starred")}
          />
        </nav>

        {/* Spaces */}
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
          >
            <Plus style={{ width: 11, height: 11 }} />
          </button>
        </div>
        <div style={{ padding: "0 8px" }}>
          <NavItem
            icon={
              <div
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 2,
                  background: C.terra,
                  flexShrink: 0,
                }}
              />
            }
            label="Không gian của tôi"
          />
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

      {/* ── Right area ── */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
        }}
      >
        {/* ── Header ── */}
        <header
          style={{
            height: 56,
            flexShrink: 0,
            background: C.white,
            borderBottom: `1px solid rgba(44,36,22,0.08)`,
            boxShadow: "0 1px 8px rgba(44,36,22,0.06)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 24px",
            position: "relative",
            zIndex: 20,
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 4,
                background: C.terra,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: font,
                fontWeight: 800,
                fontSize: 14,
                color: "#fff",
              }}
            >
              M
            </div>
            <span
              style={{
                fontFamily: font,
                fontWeight: 800,
                fontSize: 17,
                color: C.ink,
                letterSpacing: -0.2,
              }}
            >
              miro
            </span>
            {/* <div
              style={{
                padding: "2px 9px",
                borderRadius: 2,
                background: C.mustardLight,
                fontFamily: font,
                fontWeight: 700,
                fontSize: 10,
                color: C.inkMid,
                letterSpacing: 0.8,
                textTransform: "uppercase",
              }}
            >
              Miễn phí
            </div> */}
          </div>

          {/* Right actions */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <ClayBtn
              variant="ghost"
              size="sm"
              onClick={() => setInviteOpen(true)}
            >
              <Users style={{ width: 13, height: 13 }} /> Mời thành viên
            </ClayBtn>
            {/* <ClayBtn variant="primary" size="sm" onClick={() => {}}>
              <Zap style={{ width: 12, height: 12 }} /> Nâng cấp
            </ClayBtn> */}
            <IconBtn title="Thông báo">
              <Bell style={{ width: 16, height: 16 }} />
            </IconBtn>

            {/* Avatar menu */}
            <div style={{ position: "relative" }}>
              <div
                onClick={() => setAvatarMenu(!avatarMenu)}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: `linear-gradient(135deg, ${C.terra}, ${C.mustard})`,
                  cursor: "pointer",
                  flexShrink: 0,
                  border: `2px solid ${avatarMenu ? C.terra : "transparent"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: font,
                  fontWeight: 700,
                  fontSize: 13,
                  color: "#fff",
                  transition: `border-color 0.15s ease`,
                }}
              >
                H
              </div>

              {avatarMenu && (
                <>
                  <div
                    style={{ position: "fixed", inset: 0, zIndex: 90 }}
                    onClick={() => setAvatarMenu(false)}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: "calc(100% + 8px)",
                      right: 0,
                      background: C.white,
                      borderRadius: 6,
                      padding: 8,
                      border: `1px solid rgba(44,36,22,0.10)`,
                      boxShadow:
                        "0 12px 40px rgba(44,36,22,0.16), 0 4px 12px rgba(44,36,22,0.08)",
                      zIndex: 100,
                      minWidth: 200,
                    }}
                  >
                    <div
                      style={{
                        padding: "8px 10px 10px",
                        borderBottom: `1px solid rgba(44,36,22,0.08)`,
                        marginBottom: 4,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: font,
                          fontWeight: 700,
                          fontSize: 13,
                          color: C.ink,
                        }}
                      >
                        Hoàng Phúc
                      </div>
                      <div
                        style={{
                          fontFamily: font,
                          fontWeight: 400,
                          fontSize: 11,
                          color: C.muted,
                          marginTop: 2,
                        }}
                      >
                        hoangphuc@startup.io
                      </div>
                    </div>
                    {[
                      {
                        label: "👤 Hồ sơ cá nhân",
                        action: () => {
                          router.push("/profile");
                          setAvatarMenu(false);
                        },
                      },
                      {
                        label: "⚙️ Cài đặt",
                        action: () => setAvatarMenu(false),
                      },
                      {
                        label: "⚡ Nâng cấp Pro",
                        action: () => setAvatarMenu(false),
                      },
                    ].map((item) => (
                      <button
                        key={item.label}
                        onClick={item.action}
                        style={{
                          width: "100%",
                          display: "block",
                          textAlign: "left",
                          padding: "8px 10px",
                          border: "none",
                          background: "transparent",
                          borderRadius: 3,
                          cursor: "pointer",
                          fontFamily: font,
                          fontWeight: 500,
                          fontSize: 13,
                          color: C.inkMid,
                          transition: "all 0.12s ease",
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLElement).style.background =
                            C.bgLight;
                          (e.currentTarget as HTMLElement).style.color =
                            C.terra;
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLElement).style.background =
                            "transparent";
                          (e.currentTarget as HTMLElement).style.color =
                            C.inkMid;
                        }}
                      >
                        {item.label}
                      </button>
                    ))}
                    <div
                      style={{
                        borderTop: `1px solid rgba(44,36,22,0.08)`,
                        marginTop: 4,
                        paddingTop: 4,
                      }}
                    >
                      <button
                        onClick={handleLogout}
                        style={{
                          width: "100%",
                          display: "block",
                          textAlign: "left",
                          padding: "8px 10px",
                          border: "none",
                          background: "transparent",
                          borderRadius: 3,
                          cursor: "pointer",
                          fontFamily: font,
                          fontWeight: 500,
                          fontSize: 13,
                          color: C.coral,
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLElement).style.background =
                            "#fdf0ef";
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLElement).style.background =
                            "transparent";
                        }}
                      >
                        🚪 Đăng xuất
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* ── Main content ── */}
        <main style={{ flex: 1, overflowY: "auto", padding: "28px 28px 48px" }}>
          {/* Templates section */}
          {/* <div
            style={{
              background: C.white,
              borderRadius: 6,
              padding: "20px 22px 24px",
              border: `1px solid rgba(44,36,22,0.08)`,
              boxShadow: shadows.card,
              marginBottom: 28,
            }}
          >
            <button
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                border: "none",
                background: "transparent",
                cursor: "pointer",
                marginBottom: 16,
                fontFamily: font,
                fontWeight: 700,
                fontSize: 13,
                color: C.inkMid,
                letterSpacing: 0.6,
                textTransform: "uppercase",
              }}
            >
              Mẫu cho mọi vai trò{" "}
              <ChevronDown style={{ width: 14, height: 14, color: C.muted }} />
            </button>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(96px, 1fr))",
                gap: 12,
              }}
            >
              {templates.map((tpl) => (
                <TemplateCard
                  key={tpl.name}
                  tpl={tpl}
                  onClick={() => router.push("/board")}
                />
              ))}
            </div>
          </div> */}

          {/* Boards header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <h2
              style={{
                fontFamily: font,
                fontWeight: 800,
                fontSize: 17,
                color: C.ink,
                letterSpacing: -0.2,
                margin: 0,
                textTransform: "uppercase",
                // letterSpacing: 1,
              }}
            >
              Bảng trong nhóm này
            </h2>
            <div style={{ display: "flex", gap: 8 }}>
              <ClayBtn variant="ghost" size="sm" onClick={() => {}}>
                Khám phá mẫu
              </ClayBtn>
              <ClayBtn
                variant="primary"
                size="sm"
                onClick={() => setCreateOpen(true)}
              >
                <Plus style={{ width: 13, height: 13 }} /> Tạo mới
              </ClayBtn>
            </div>
          </div>

          {/* Filter / Sort row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 14,
              flexWrap: "wrap",
              gap: 10,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                flexWrap: "wrap",
              }}
            >
              <span
                style={{
                  fontFamily: font,
                  fontWeight: 600,
                  fontSize: 11,
                  color: C.muted,
                  letterSpacing: 0.8,
                  textTransform: "uppercase",
                }}
              >
                Lọc theo
              </span>
              {(["Tất cả boards", "Của bất kỳ ai"] as const).map((opt) => (
                <select
                  key={opt}
                  style={{
                    padding: "6px 10px",
                    borderRadius: 3,
                    border: `1px solid rgba(44,36,22,0.14)`,
                    background: C.white,
                    fontFamily: font,
                    fontWeight: 500,
                    fontSize: 12,
                    color: C.inkMid,
                    cursor: "pointer",
                    outline: "none",
                    appearance: "none",
                  }}
                >
                  <option>{opt}</option>
                </select>
              ))}
              <span
                style={{
                  fontFamily: font,
                  fontWeight: 600,
                  fontSize: 11,
                  color: C.muted,
                  letterSpacing: 0.8,
                  textTransform: "uppercase",
                }}
              >
                Sắp xếp theo
              </span>
              <select
                style={{
                  padding: "6px 10px",
                  borderRadius: 3,
                  border: `1px solid rgba(44,36,22,0.14)`,
                  background: C.white,
                  fontFamily: font,
                  fontWeight: 500,
                  fontSize: 12,
                  color: C.inkMid,
                  cursor: "pointer",
                  outline: "none",
                  appearance: "none",
                }}
              >
                <option>Mở gần nhất</option>
              </select>
            </div>

            {/* View toggle */}
            <div
              style={{
                display: "flex",
                gap: 2,
                padding: "3px",
                background: C.bgLight,
                borderRadius: 4,
                border: `1px solid rgba(44,36,22,0.10)`,
              }}
            >
              {(
                [
                  { key: "grid", Icon: Grid3x3 },
                  { key: "list", Icon: List },
                ] as const
              ).map(({ key, Icon }) => (
                <button
                  key={key}
                  onClick={() => setView(key as "grid" | "list")}
                  style={{
                    width: 30,
                    height: 28,
                    borderRadius: 3,
                    border: "none",
                    cursor: "pointer",
                    background: view === key ? C.white : "transparent",
                    color: view === key ? C.terra : C.muted,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: view === key ? shadows.card : "none",
                    transition: `all 0.14s ease`,
                  }}
                >
                  <Icon style={{ width: 14, height: 14 }} />
                </button>
              ))}
            </div>
          </div>

          {/* Table header (list view only) */}
          {/* {view === "list" && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "6px 18px 8px",
                marginBottom: 6,
              }}
            >
              <div style={{ width: 44, flexShrink: 0 }} />
              <div
                style={{
                  flex: 1,
                  fontFamily: font,
                  fontWeight: 700,
                  fontSize: 10,
                  color: C.muted,
                  letterSpacing: 1.2,
                  textTransform: "uppercase",
                }}
              >
                Tên
              </div>
              <div
                style={{
                  minWidth: 110,
                  fontFamily: font,
                  fontWeight: 700,
                  fontSize: 10,
                  color: C.muted,
                  letterSpacing: 1.2,
                  textTransform: "uppercase",
                }}
                className="col-owner"
              >
                Chủ sở hữu
              </div>
              <div
                style={{
                  width: 72,
                  fontFamily: font,
                  fontWeight: 700,
                  fontSize: 10,
                  color: C.muted,
                  letterSpacing: 1.2,
                  textTransform: "uppercase",
                }}
              >
                Hành động
              </div>
            </div>
          )} */}

          {/* Board list / grid */}
          {view === "list" ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {boards.map((b) => (
                <BoardRow
                  key={b.name}
                  board={b}
                  onClick={() => router.push("/board/1")}
                />
              ))}
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
                gap: 14,
              }}
            >
              {boards.map((b) => (
                <BoardGridCard
                  key={b.name}
                  board={b}
                  onClick={() => router.push("/board/1")}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      {inviteOpen && <InviteModal onClose={() => setInviteOpen(false)} />}
      {createOpen && (
        <CreateBoardModal
          onClose={() => setCreateOpen(false)}
          onConfirm={(_name, _templateId) => {
            setCreateOpen(false);
            router.push("/board/1");
          }}
        />
      )}
      {spaceOpen && (
        <CreateSpaceModal
          onClose={() => setSpaceOpen(false)}
          onConfirm={() => setSpaceOpen(false)}
        />
      )}
      <FloatingToast
        show={toast.show}
        message={toast.message}
        tone={toast.tone}
      />
      <style>{`
        @media (max-width: 640px) {
          .col-owner { display: none !important; }
          .col-date  { display: none !important; }
        }
      `}</style>
    </div>
  );
}
