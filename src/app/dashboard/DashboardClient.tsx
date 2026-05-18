"use client";

import { Plus, Bell, Users, Grid3x3, List, X, Edit, Trash } from "lucide-react";
import { useEffect, useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Sidebar } from "./(component)/Sidebar";
import { ClayBtn, shadows } from "@/components/clay/ClayElements";
import { FloatingToast } from "@/components/clay/FloatingToast";
import { InviteModal } from "./(component)/InviteModal";
import { C } from "@/components/clay/color";
import { BoardRow } from "./(component)/BoardRow";
import { IconBtn } from "./(component)/IconBtn";
import { BoardGridCard } from "./(component)/BoardGridCard";
import { CreateBoardModal } from "./(component)/CreateBoardModal";
import { CreateSpaceModal } from "./(component)/CreateSpaceModal";
import { createClient } from "@/utils/supabase/client";

const font = "var(--font-mcm)";
const supabase = createClient();

const SPACE_COLORS = [C.terra, C.mustard, C.olive, C.steel, C.coral, C.walnut];
const SPACE_ICONS = ["◆", "◉", "▲", "⬡", "◈", "★", "⬤", "▪"];

export type Space = {
  id: string;
  name: string;
  color?: string;
  icon?: string;
  slug?: string;
};

export type Board = {
  id: string;
  space_id: string;
  created_by: string;
  name: string;
  content?: unknown;
  is_public: boolean;
  created_at: string;
  updated_at: string;
};

function EditSpaceModal({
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

export default function DashboardClient({
  initialSpaces,
}: {
  initialSpaces: Space[];
}) {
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
  const [renameOpen, setRenameOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedSpace, setSelectedSpace] = useState<Space | null>(null);
  const [renameValue, setRenameValue] = useState("");
  const [renameColor, setRenameColor] = useState(C.terra);
  const [renameIcon, setRenameIcon] = useState(SPACE_ICONS[0]);
  const [toast, setToast] = useState<{
    show: boolean;
    message: string;
    tone: "success" | "error" | "info";
  }>({
    show: false,
    message: "",
    tone: "success",
  });
  const [spaces, setSpaces] = useState<Space[]>(initialSpaces);
  const [boards, setBoards] = useState<Board[]>([]);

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

  const fetchBoardsBySpace = useCallback(async (spaceId: string) => {
    try {
      const { data, error } = await supabase
        .from("boards")
        .select(
          "id,space_id,created_by,name,content,is_public,created_at,updated_at",
        )
        .eq("space_id", spaceId)
        .order("updated_at", { ascending: false });
      if (error) {
        showToast(error.message, "error");
        return;
      }
      setBoards((data as Board[]) || []);
    } catch (err: unknown) {
      showToast(getErrorMessage(err) || "Lỗi khi tải boards", "error");
    }
  }, []);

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
      await fetchSpaces();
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
    } catch (err: unknown) {
      showToast(getErrorMessage(err) || "Lỗi khi xóa", "error");
    }
  }

  useEffect(() => {
    if (selectedSpace?.id) {
      // eslint-disable-next-line
      void fetchBoardsBySpace(selectedSpace.id);
    } else {
      setBoards([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedSpace?.id]);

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
      <Sidebar
        spaces={spaces}
        selectedSpace={selectedSpace}
        searchVal={searchVal}
        searchFoc={searchFoc}
        activeNav={activeNav}
        onSearchChange={setSearchVal}
        onSearchFocus={setSearchFoc}
        onNavChange={setActiveNav}
        onSpaceOpen={() => setSpaceOpen(true)}
        onSpaceSelect={(spaceId) => {
          const space = spaces.find((s) => s.id === spaceId);
          if (space) setSelectedSpace(space);
        }}
        onRenameSpace={handleRenameSpace}
        onDeleteSpace={handleDeleteSpace}
        onLogout={handleLogout}
      />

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

          {view === "list" ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {selectedSpace ? (
                boards.length === 0 ? (
                  <div
                    style={{
                      padding: "32px 24px",
                      textAlign: "center",
                      color: C.muted,
                    }}
                  >
                    Không có board nào trong space này
                  </div>
                ) : (
                  boards.map((b) => (
                    <BoardRow
                      key={b.id}
                      board={{
                        name: b.name,
                        emoji: "⬡",
                        modifier: "Bạn",
                        date: new Date(b.updated_at).toLocaleDateString(
                          "vi-VN",
                        ),
                        owner: "Bạn",
                        color: "#dce8ec",
                      }}
                      onClick={() => router.push(`/board/${b.id}`)}
                    />
                  ))
                )
              ) : (
                <div
                  style={{
                    padding: "32px 24px",
                    textAlign: "center",
                    color: C.muted,
                  }}
                >
                  Chọn một space để xem boards
                </div>
              )}
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
                gap: 14,
              }}
            >
              {selectedSpace ? (
                boards.length === 0 ? (
                  <div
                    style={{
                      gridColumn: "1 / -1",
                      padding: "32px 24px",
                      textAlign: "center",
                      color: C.muted,
                    }}
                  >
                    Không có board nào trong space này
                  </div>
                ) : (
                  boards.map((b) => (
                    <BoardGridCard
                      key={b.id}
                      board={{
                        name: b.name,
                        emoji: "⬡",
                        modifier: "Bạn",
                        date: new Date(b.updated_at).toLocaleDateString(
                          "vi-VN",
                        ),
                        owner: "Bạn",
                        color: "#dce8ec",
                      }}
                      onClick={() => router.push(`/board/${b.id}`)}
                    />
                  ))
                )
              ) : (
                <div
                  style={{
                    gridColumn: "1 / -1",
                    padding: "32px 24px",
                    textAlign: "center",
                    color: C.muted,
                  }}
                >
                  Chọn một space để xem boards
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {inviteOpen && <InviteModal onClose={() => setInviteOpen(false)} />}
      {createOpen && (
        <CreateBoardModal
          onClose={() => setCreateOpen(false)}
          onConfirm={async (boardName) => {
            if (!selectedSpace) {
              showToast("Vui lòng chọn một space trước", "error");
              return;
            }
            try {
              const { data, error } = await supabase
                .from("boards")
                .insert({
                  space_id: selectedSpace.id,
                  name: boardName,
                  is_public: false,
                })
                .select()
                .single();

              if (error) {
                showToast(error.message, "error");
                return;
              }

              setCreateOpen(false);
              await fetchBoardsBySpace(selectedSpace.id);
              router.push(`/board/${data.id}`);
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
      <style>{`\n        @media (max-width: 640px) {\n          .col-owner { display: none !important; }\n          .col-date  { display: none !important; }\n        }\n      `}</style>
    </div>
  );
}
