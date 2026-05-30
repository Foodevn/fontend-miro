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
  Edit,
  Trash,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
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
import { Board } from "@/type/Board";
import { Space } from "@/type/Space";
import { EditSpaceModal } from "./(component)/EditSpaceModal";
import UserMenu from "./(component)/UserMenu";

const font = "var(--font-mcm)";

const SPACE_ICONS = ["◆", "◉", "▲", "⬡", "◈", "★", "⬤", "▪"];
const supabase = createClient();
const STAR_STORAGE_KEY = "miro.starredBoards";

export default function DashboardClient({
  initialSpaces,
}: {
  initialSpaces: Space[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const logoutTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [view, setView] = useState<"grid" | "list">("list");
  const [searchVal, setSearchVal] = useState("");
  const [searchFoc, setSearchFoc] = useState(false);
  const [activeNav, setActiveNav] = useState("home");
  const [inviteOpen, setInviteOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [spaceOpen, setSpaceOpen] = useState(false);
  const [renameOpen, setRenameOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedSpace, setSelectedSpace] = useState<Space | null>(null);
  const [renameValue, setRenameValue] = useState("");
  const [renameColor, setRenameColor] = useState(C.terra);
  const [renameIcon, setRenameIcon] = useState(SPACE_ICONS[0]);
  const [spaces, setSpaces] = useState<Space[]>(initialSpaces);
  const [editableSpaces, setEditableSpaces] = useState<Space[]>([]);
  const [currentUser, setCurrentUser] = useState<{
    name: string;
    email: string;
  }>({
    name: "Người dùng",
    email: "",
  });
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

  const [boards, setBoards] = useState<Board[]>([]);
  const [boardsLoading, setBoardsLoading] = useState(true);
  const [starredBoardIds, setStarredBoardIds] = useState<string[]>([]);
  const currentSpaceId = searchParams.get("space");
  const boardSkeletonCount = view === "list" ? 6 : 8;
  const normalizedSearch = searchVal.trim().toLowerCase();
  const hasSearch = normalizedSearch.length > 0;

  const getBoardTime = (board: Board) => {
    if (board.updatedAt) {
      const stamp = Date.parse(board.updatedAt);
      if (!Number.isNaN(stamp)) return stamp;
    }
    const fallback = Date.parse(board.date);
    return Number.isNaN(fallback) ? 0 : fallback;
  };

  const isStarred = (id?: string) =>
    id ? starredBoardIds.includes(id) : false;

  const baseBoards = (() => {
    if (activeNav === "recent") {
      return [...boards].sort((a, b) => getBoardTime(b) - getBoardTime(a));
    }
    if (activeNav === "starred") {
      return boards.filter((board) => isStarred(board.id));
    }
    return boards;
  })();

  const filteredBoards = hasSearch
    ? baseBoards.filter((board) => {
        const haystack =
          `${board.name ?? ""} ${board.owner ?? ""}`.toLowerCase();
        return haystack.includes(normalizedSearch);
      })
    : baseBoards;
  const listTitle =
    activeNav === "recent"
      ? "Gần đây"
      : activeNav === "starred"
        ? "Đã đánh dấu"
        : "Bảng trong nhóm này";
  const showBoardsEmpty = !boardsLoading && boards.length === 0;
  const showStarredEmpty =
    !boardsLoading &&
    activeNav === "starred" &&
    boards.length > 0 &&
    baseBoards.length === 0;
  const showSearchEmpty =
    !boardsLoading &&
    !showBoardsEmpty &&
    !showStarredEmpty &&
    hasSearch &&
    filteredBoards.length === 0;

  async function refreshEditableSpaces() {
    const list = await getEditableSpaces();
    setEditableSpaces(list || []);
  }

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STAR_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as string[] | null;
      if (Array.isArray(parsed)) setStarredBoardIds(parsed);
    } catch (err) {
      console.warn("Failed to read starred boards", err);
    }
  }, []);

  const toggleStarredBoard = (id: string) => {
    setStarredBoardIds((current) => {
      const set = new Set(current);
      if (set.has(id)) {
        set.delete(id);
      } else {
        set.add(id);
      }
      const next = Array.from(set);
      try {
        localStorage.setItem(STAR_STORAGE_KEY, JSON.stringify(next));
      } catch (err) {
        console.warn("Failed to save starred boards", err);
      }
      return next;
    });
  };

  const removeStarredBoard = (id: string) => {
    setStarredBoardIds((current) => {
      if (!current.includes(id)) return current;
      const next = current.filter((value) => value !== id);
      try {
        localStorage.setItem(STAR_STORAGE_KEY, JSON.stringify(next));
      } catch (err) {
        console.warn("Failed to save starred boards", err);
      }
      return next;
    });
  };

  useEffect(() => {
    void (async () => {
      await refreshEditableSpaces();
    })();
  }, []);

  useEffect(() => {
    void (async () => {
      const { data } = await supabase.auth.getUser();
      const user = data.user;
      if (!user) return;

      const name =
        user.user_metadata?.full_name ||
        user.user_metadata?.name ||
        user.email?.split("@")[0] ||
        "Người dùng";

      setCurrentUser({
        name,
        email: user.email ?? "",
      });
    })();
  }, []);

  async function ensureOwnerMembership() {
    const syncResponse = await fetch("/api/space-members/ensure-owner", {
      method: "POST",
    });

    if (!syncResponse.ok) {
      const syncError = (await syncResponse.json().catch(() => null)) as {
        error?: string;
      } | null;
      console.warn(
        "Không sync được membership của owner",
        syncError?.error ?? syncResponse.statusText,
      );
    }
  }

  useEffect(() => {
    let active = true;

    async function loadBoards() {
      setBoardsLoading(true);
      try {
        if (!currentSpaceId) {
          const userBoards = await getBoardsByUser();
          if (active) setBoards(userBoards);
          return;
        }

        await ensureOwnerMembership();

        const { data, error } = await supabase
          .from("boards")
          .select("id,name,content,created_by_name,updated_at,space_id")
          .eq("space_id", currentSpaceId)
          .order("updated_at", { ascending: false });

        if (error) {
          showToast(error.message, "error");
          return;
        }

        const mapped = (
          (data ?? []) as Array<{
            id: string;
            name: string | null;
            content: { emoji?: string } | null;
            created_by_name: string | null;
            updated_at: string | null;
          }>
        ).map((r) => ({
          id: r.id,
          name: r.name ?? "Untitled",
          emoji: (r.content && r.content.emoji) || "▪",
          modifier: "",
          date: r.updated_at ? new Date(r.updated_at).toLocaleString() : "",
          updatedAt: r.updated_at ?? "",
          owner: r.created_by_name ?? "",
          color: C.terra,
        }));
        console.log("hihi", mapped);
        if (active) setBoards(mapped);
      } catch (err: unknown) {
        showToast(getErrorMessage(err) || "Lỗi khi tải boards", "error");
      } finally {
        if (active) setBoardsLoading(false);
      }
    }

    void loadBoards();
    return () => {
      active = false;
    };
  }, [currentSpaceId]);

  async function fetchSpaces() {
    try {
      const { data, error } = await supabase
        .from("spaces")
        .select("id,name,color,icon,slug")
        .order("updated_at", { ascending: false });
      if (error) {
        showToast(error.message, "error");
        return;
      }
      setSpaces((data as Space[]) || []);
    } catch (err: unknown) {
      showToast(getErrorMessage(err) || "Lỗi khi tải spaces", "error");
    }
  }

  async function handleCreateSpace(space: {
    name: string;
    color: string;
    icon: string;
    access: string;
  }) {
    try {
      const userRes = await supabase.auth.getUser();
      const user = (userRes as { data?: { user?: { id: string } } }).data?.user;
      if (!user) {
        showToast("Bạn cần đăng nhập để tạo space", "error");
        return;
      }
      const slug = slugify(space.name || "space");
      const insert = {
        owner_id: user.id,
        name: space.name,
        description: "",
        slug,
        color: space.color,
        icon: space.icon,
      };
      const { error } = await supabase.from("spaces").insert(insert);
      if (error) {
        showToast(error.message, "error");
        return;
      }

      showToast("Tạo không gian thành công", "success");
      await ensureOwnerMembership();
      await fetchSpaces();
      await refreshEditableSpaces();
    } catch (err: unknown) {
      showToast(getErrorMessage(err) || "Lỗi khi tạo space", "error");
    }
  }

  async function handleRenameSpace(id: string) {
    const space = spaces.find((item) => item.id === id) ?? null;
    if (!space) {
      showToast("Không tìm thấy không gian để sửa", "error");
      return;
    }
    setSelectedSpace(space);
    setRenameValue(space.name);
    setRenameColor(space.color || C.terra);
    setRenameIcon(space.icon || SPACE_ICONS[0]);
    setRenameOpen(true);
  }

  async function handleDeleteSpace(id: string) {
    const space = spaces.find((item) => item.id === id) ?? null;
    if (!space) {
      showToast("Không tìm thấy không gian để xóa", "error");
      return;
    }
    setSelectedSpace(space);
    setDeleteOpen(true);
  }

  async function confirmRenameSpace() {
    if (!selectedSpace) return;
    const nextName = renameValue.trim();
    if (!nextName) {
      showToast("Tên không gian không được để trống", "error");
      return;
    }

    try {
      const { error } = await supabase
        .from("spaces")
        .update({
          name: nextName,
          color: renameColor,
          icon: renameIcon,
        })
        .eq("id", selectedSpace.id);
      if (error) {
        showToast(error.message, "error");
        return;
      }
      showToast("Đổi tên thành công", "success");
      setRenameOpen(false);
      setSelectedSpace(null);
      await fetchSpaces();
      await refreshEditableSpaces();
    } catch (err: unknown) {
      showToast(getErrorMessage(err) || "Lỗi khi đổi tên", "error");
    }
  }

  async function confirmDeleteSpace() {
    if (!selectedSpace) return;

    try {
      const { error } = await supabase
        .from("spaces")
        .delete()
        .eq("id", selectedSpace.id);
      if (error) {
        showToast(error.message, "error");
        return;
      }
      showToast("Xóa không gian thành công", "success");
      setDeleteOpen(false);
      setSelectedSpace(null);
      await fetchSpaces();
      await refreshEditableSpaces();
    } catch (err: unknown) {
      showToast(getErrorMessage(err) || "Lỗi khi xóa", "error");
    }
  }

  const handleLogout = async () => {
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
                {(currentUser.name || "").trim().charAt(0).toUpperCase() || "U"}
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
                  {currentUser.name}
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
              onClick={() => setSpaceOpen(true)}
            >
              <Plus style={{ width: 13, height: 13 }} />
            </button>
          </div>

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
            onClick={() => {
              setActiveNav("home");
              router.push(`/dashboard`);
            }}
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
            onClick={() => setSpaceOpen(true)}
          >
            <Plus style={{ width: 11, height: 11 }} />
          </button>
        </div>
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
                  onClick={() => router.push(`/dashboard?space=${s.id}`)}
                />
              </div>
              <div style={{ display: "flex", gap: 6, paddingRight: 6 }}>
                <button
                  title="Đổi tên"
                  onClick={() => handleRenameSpace(s.id)}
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
                  onClick={() => handleDeleteSpace(s.id)}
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

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
        }}
      >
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
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <ClayBtn
              variant="ghost"
              size="sm"
              onClick={() => setInviteOpen(true)}
            >
              <Users style={{ width: 13, height: 13 }} /> Mời thành viên
            </ClayBtn>
            <IconBtn title="Thông báo">
              <Bell style={{ width: 16, height: 16 }} />
            </IconBtn>
            <UserMenu
              onLogout={handleLogout}
              userName={currentUser.name}
              userEmail={currentUser.email}
            />
          </div>
        </header>

        <main style={{ flex: 1, overflowY: "auto", padding: "28px 28px 48px" }}>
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
              }}
            >
              {listTitle}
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

          {boardsLoading ? (
            view === "list" ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {Array.from({ length: boardSkeletonCount }).map((_, idx) => (
                  <div
                    key={`board-skeleton-${idx}`}
                    style={{
                      height: 58,
                      borderRadius: 6,
                      border: `1px solid rgba(44,36,22,0.08)`,
                      background:
                        "linear-gradient(90deg, rgba(44,36,22,0.06) 0%, rgba(44,36,22,0.14) 50%, rgba(44,36,22,0.06) 100%)",
                      backgroundSize: "240px 100%",
                      animation: "board-skeleton 1.1s ease-in-out infinite",
                      animationDelay: `${idx * 0.06}s`,
                    }}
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
                {Array.from({ length: boardSkeletonCount }).map((_, idx) => (
                  <div
                    key={`board-skeleton-${idx}`}
                    style={{
                      height: 140,
                      borderRadius: 10,
                      border: `1px solid rgba(44,36,22,0.08)`,
                      background:
                        "linear-gradient(90deg, rgba(44,36,22,0.06) 0%, rgba(44,36,22,0.14) 50%, rgba(44,36,22,0.06) 100%)",
                      backgroundSize: "240px 100%",
                      animation: "board-skeleton 1.1s ease-in-out infinite",
                      animationDelay: `${idx * 0.06}s`,
                    }}
                  />
                ))}
              </div>
            )
          ) : showBoardsEmpty ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                padding: "36px 20px",
                borderRadius: 12,
                border: "1px dashed rgba(44,36,22,0.18)",
                background: C.bgLight,
              }}
            >
              <div
                style={{
                  fontFamily: font,
                  fontWeight: 700,
                  fontSize: 16,
                  color: C.ink,
                }}
              >
                Chưa có board nào
              </div>
              <div
                style={{
                  fontFamily: font,
                  fontWeight: 500,
                  fontSize: 12,
                  color: C.muted,
                }}
              >
                Hãy tạo board đầu tiên để bắt đầu làm việc.
              </div>
              <ClayBtn
                variant="primary"
                size="sm"
                onClick={() => setCreateOpen(true)}
              >
                <Plus style={{ width: 13, height: 13 }} /> Tạo board
              </ClayBtn>
            </div>
          ) : showStarredEmpty ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                padding: "30px 20px",
                borderRadius: 12,
                border: "1px dashed rgba(44,36,22,0.18)",
                background: C.bgLight,
              }}
            >
              <div
                style={{
                  fontFamily: font,
                  fontWeight: 700,
                  fontSize: 16,
                  color: C.ink,
                }}
              >
                Chưa có board được đánh dấu
              </div>
              <div
                style={{
                  fontFamily: font,
                  fontWeight: 500,
                  fontSize: 12,
                  color: C.muted,
                }}
              >
                Hãy bấm sao trên board để đánh dấu nhanh.
              </div>
              <ClayBtn
                variant="ghost"
                size="sm"
                onClick={() => setActiveNav("home")}
              >
                Xem tất cả board
              </ClayBtn>
            </div>
          ) : showSearchEmpty ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                padding: "30px 20px",
                borderRadius: 12,
                border: "1px dashed rgba(44,36,22,0.18)",
                background: C.bgLight,
              }}
            >
              <div
                style={{
                  fontFamily: font,
                  fontWeight: 700,
                  fontSize: 16,
                  color: C.ink,
                }}
              >
                Không tìm thấy board phù hợp
              </div>
              <div
                style={{
                  fontFamily: font,
                  fontWeight: 500,
                  fontSize: 12,
                  color: C.muted,
                }}
              >
                Thử từ khóa khác hoặc xóa bộ lọc.
              </div>
              <ClayBtn
                variant="ghost"
                size="sm"
                onClick={() => setSearchVal("")}
              >
                Xóa tìm kiếm
              </ClayBtn>
            </div>
          ) : view === "list" ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {filteredBoards.map((b) => (
                <BoardRow
                  key={b.id ?? b.name}
                  board={b}
                  starred={isStarred(b.id)}
                  onToggleStar={toggleStarredBoard}
                  onClick={() => router.push(`/board/${b.id ?? ""}`)}
                  onDelete={async (id: string) => {
                    try {
                      const { error } = await supabase
                        .from("boards")
                        .delete()
                        .eq("id", id);
                      if (error) {
                        showToast(error.message, "error");
                        return;
                      }
                      setBoards((cur) => cur.filter((x) => x.id !== id));
                      removeStarredBoard(id);
                      showToast("Xóa board thành công", "success");
                    } catch (err: unknown) {
                      showToast(
                        getErrorMessage(err) || "Lỗi khi xóa board",
                        "error",
                      );
                    }
                  }}
                  onRename={async (id: string, nextName: string) => {
                    try {
                      const { error } = await supabase
                        .from("boards")
                        .update({ name: nextName })
                        .eq("id", id);
                      if (error) {
                        showToast(error.message, "error");
                        return;
                      }
                      setBoards((cur) =>
                        cur.map((br) =>
                          br.id === id ? { ...br, name: nextName } : br,
                        ),
                      );
                      showToast("Đổi tên board thành công", "success");
                    } catch (err: unknown) {
                      showToast(
                        getErrorMessage(err) || "Lỗi khi đổi tên board",
                        "error",
                      );
                    }
                  }}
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
              {filteredBoards.map((b) => (
                <BoardGridCard
                  key={b.name}
                  board={b}
                  starred={isStarred(b.id)}
                  onToggleStar={toggleStarredBoard}
                  onClick={() => router.push(`/board/${b.id ?? ""}`)}
                  onDelete={async (id: string) => {
                    try {
                      const { error } = await supabase
                        .from("boards")
                        .delete()
                        .eq("id", id);
                      if (error) {
                        showToast(error.message, "error");
                        return;
                      }
                      setBoards((cur) => cur.filter((x) => x.id !== id));
                      removeStarredBoard(id);
                      showToast("Xóa board thành công", "success");
                    } catch (err: unknown) {
                      showToast(
                        getErrorMessage(err) || "Lỗi khi xóa board",
                        "error",
                      );
                    }
                  }}
                  onRename={async (id: string, nextName: string) => {
                    try {
                      const { error } = await supabase
                        .from("boards")
                        .update({ name: nextName })
                        .eq("id", id);
                      if (error) {
                        showToast(error.message, "error");
                        return;
                      }
                      setBoards((cur) =>
                        cur.map((br) =>
                          br.id === id ? { ...br, name: nextName } : br,
                        ),
                      );
                      showToast("Đổi tên board thành công", "success");
                    } catch (err: unknown) {
                      showToast(
                        getErrorMessage(err) || "Lỗi khi đổi tên board",
                        "error",
                      );
                    }
                  }}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      {inviteOpen && (
        <InviteModal
          SPACES={(spaces ?? []) as Space[]}
          onClose={() => setInviteOpen(false)}
        />
      )}
      {createOpen && (
        <CreateBoardModal
          onClose={() => setCreateOpen(false)}
          availableSpaces={editableSpaces}
          onConfirm={async (name, templateId, spaceId) => {
            try {
              const board = (await createBoard({
                name,
                templateId,
                spaceId,
              })) as Board;
              setCreateOpen(false);
              router.push(`/board/${board.id}`);
            } catch (err: unknown) {
              showToast(getErrorMessage(err) || "Lỗi khi tạo board", "error");
            }
          }}
        />
      )}
      {spaceOpen && (
        <CreateSpaceModal
          onClose={() => setSpaceOpen(false)}
          onConfirm={(space) => {
            handleCreateSpace(space);
            setSpaceOpen(false);
          }}
        />
      )}
      {renameOpen && selectedSpace && (
        <EditSpaceModal
          spaceId={selectedSpace.id}
          spaceName={selectedSpace.name}
          value={renameValue}
          color={renameColor}
          icon={renameIcon}
          onChange={setRenameValue}
          onChangeColor={setRenameColor}
          onChangeIcon={setRenameIcon}
          onClose={() => {
            setRenameOpen(false);
            setSelectedSpace(null);
          }}
          onConfirm={confirmRenameSpace}
        />
      )}
      {deleteOpen && selectedSpace && (
        <DeleteSpaceConfirmModal
          spaceName={selectedSpace.name}
          onClose={() => {
            setDeleteOpen(false);
            setSelectedSpace(null);
          }}
          onConfirm={confirmDeleteSpace}
        />
      )}
      <FloatingToast
        show={toast.show}
        message={toast.message}
        tone={toast.tone}
      />
      <style>
        {`       
        @media (max-width: 640px) {         .
        col-owner { display: none !important; }         
        .col-date  { display: none !important; }
        }
        @keyframes board-skeleton {
          0% { background-position: -240px 0; }
          100% { background-position: calc(240px + 100%) 0; }
        }      
      `}
      </style>
    </div>
  );
}

function DeleteSpaceConfirmModal({
  spaceName,
  onClose,
  onConfirm,
}: {
  spaceName: string;
  onClose: () => void;
  onConfirm: () => void;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
  }, []);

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
              Xóa không gian
            </h2>
            <div
              style={{
                marginTop: 4,
                fontFamily: font,
                fontSize: 12,
                color: C.muted,
              }}
            >
              Bạn có chắc muốn xóa “{spaceName}” không?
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
            fontFamily: font,
            fontSize: 13,
            color: C.inkMid,
            lineHeight: 1.55,
          }}
        >
          Hành động này sẽ xóa không gian và dữ liệu liên quan. Bạn không thể
          hoàn tác sau khi xác nhận.
        </div>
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
            <Trash style={{ width: 13, height: 13 }} />
            Xóa không gian
          </ClayBtn>
        </div>
      </div>
    </div>
  );
}
function getErrorMessage(err: unknown) {
  if (err instanceof Error) return err.message;
  if (typeof err === "string") return err;
  try {
    return JSON.stringify(err);
  } catch {
    return "Unknown error";
  }
}

function slugify(name: string) {
  const base = name
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9\-]/g, "");
  return `${base}-${Math.random().toString(36).slice(2, 8)}`;
}

export async function getBoardsByUser(userId?: string) {
  try {
    const sup = createClient();
    let uid = userId;
    if (!uid) {
      const userRes = await sup.auth.getUser();
      uid = (userRes as { data?: { user?: { id: string } } }).data?.user?.id;
    }
    if (!uid) return [] as Board[];

    const { data, error } = await sup
      .from("boards")
      .select("id,name,content,created_by_name,updated_at,space_id")
      .eq("created_by", uid)
      .order("updated_at", { ascending: false });

    if (error) {
      console.warn(error.message);
      return [] as Board[];
    }

    const mapped = (
      (data ?? []) as Array<{
        id: string;
        name: string | null;
        content: { emoji?: string } | null;
        created_by_name: string | null;
        updated_at: string | null;
      }>
    ).map((r) => ({
      id: r.id,
      name: r.name ?? "Untitled",
      emoji: (r.content && r.content.emoji) || "▪",
      modifier: "",
      date: r.updated_at ? new Date(r.updated_at).toLocaleString() : "",
      updatedAt: r.updated_at ?? "",
      owner: r.created_by_name ?? "",
      color: C.terra,
    }));

    return mapped as Board[];
  } catch (err: unknown) {
    console.warn(err);
    return [] as Board[];
  }
}

async function getEditableSpaces() {
  try {
    const userRes = await supabase.auth.getUser();
    const uid = (userRes as { data?: { user?: { id: string } } }).data?.user
      ?.id;
    if (!uid) return [] as Space[];

    const { data: memberships, error: memErr } = await supabase
      .from("space_members")
      .select("space_id,role")
      .eq("user_id", uid)
      .in("role", ["admin", "editor"]);

    if (memErr) console.warn("Error fetching memberships", memErr.message);

    const memberSpaceIds = (memberships ?? []) as Array<{
      space_id: string;
      role: string;
    }>;
    const idsToFetch = Array.from(
      new Set([...memberSpaceIds.map((m) => m.space_id)]),
    );
    const { data: spacesData, error: spacesErr } = await supabase
      .from("spaces")
      .select("id,name,color,icon,slug")
      .in("id", idsToFetch);

    if (spacesErr) {
      console.warn("Error fetching spaces details", spacesErr.message);
    }

    return (spacesData as Space[]) || [];
  } catch (err) {
    console.warn(err);
    return [] as Space[];
  }
}

async function createBoard(params: {
  name: string;
  templateId: string;
  spaceId: string;
}) {
  const { name, templateId, spaceId } = params;
  const userRes = await supabase.auth.getUser();
  const userId = (userRes as { data?: { user?: { id: string } } }).data?.user
    ?.id;
  if (!userId) throw new Error("Not authenticated");

  // minimal content based on template
  const content: Record<string, unknown> = {};
  if (templateId && templateId !== "blank") content.emoji = "▪";

  const { data, error } = await supabase
    .from("boards")
    .insert([
      {
        space_id: spaceId,
        created_by: userId,
        name,
        content,
      },
    ])
    .select()
    .single();

  if (error) throw error;
  return data as Board;
}
