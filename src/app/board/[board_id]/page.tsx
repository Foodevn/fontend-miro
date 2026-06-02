"use client";

import { useCallback, useState } from "react";
import { useRouter, useParams } from "next/navigation";

import {
  MoreHorizontal,
  Play,
  Share2,
  Sparkles,
  Video,
  MessageSquare,
  Layers,
  Users,
  Download,
  ArrowLeft,
} from "lucide-react";

import dynamic from "next/dynamic";

const TldrawWrapper = dynamic(
  () => import("@/components/board/TldrawWrapper"),
  { ssr: false },
);

const font = "var(--font-mcm)";
type PresenceUser = {
  id: string;
  name: string;
  color: string;
  role?: "editor" | "viewer" | "admin";
  isLocal?: boolean;
};

export default function BoardEditor() {
  const router = useRouter();
  const params = useParams();
  const boardId = params.board_id as string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any

  const [presenceUsers, setPresenceUsers] = useState<PresenceUser[]>([]);
  const [presenceLoading, setPresenceLoading] = useState(true);

  const handlePresenceChange = useCallback((users: PresenceUser[]) => {
    setPresenceUsers(users);
    setPresenceLoading(false);
  }, []);

  const btnBase: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: 6,
    padding: "6px 13px",
    border: "1px solid rgba(44,36,22,0.14)",
    borderRadius: 3,
    cursor: "pointer",
    background: "#fdf8f3",
    fontFamily: font,
    fontWeight: 600,
    fontSize: 12,
    color: "#4a3728",
    letterSpacing: 0.3,
    transition: "all 0.14s ease",
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        fontFamily: font,
      }}
    >
      {/* ── Header ── */}
      <header
        style={{
          flexShrink: 0,
          height: 52,
          background: "#fdf8f3",
          borderBottom: "1px solid rgba(44,36,22,0.10)",
          boxShadow: "0 1px 6px rgba(44,36,22,0.07)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 16px",
          zIndex: 1000,
          position: "relative",
        }}
      >
        {/* Left */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button
            onClick={() => router.push("/dashboard")}
            title="Quay lại"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              padding: "5px 9px",
              border: "1px solid rgba(44,36,22,0.12)",
              borderRadius: 3,
              background: "transparent",
              cursor: "pointer",
              color: "#6b5d4f",
              transition: "all 0.13s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#f5e6d3";
              (e.currentTarget as HTMLElement).style.color = "#d97642";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "transparent";
              (e.currentTarget as HTMLElement).style.color = "#6b5d4f";
            }}
          >
            <ArrowLeft style={{ width: 14, height: 14 }} />
          </button>

          <div
            style={{ width: 1, height: 22, background: "rgba(44,36,22,0.10)" }}
          />

          {/* Logo */}
          <button
            onClick={() => router.push("/dashboard")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              border: "none",
              background: "transparent",
              cursor: "pointer",
            }}
          >
            <div
              style={{
                width: 26,
                height: 26,
                borderRadius: 3,
                background: "#d97642",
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
                color: "#2c2416",
                letterSpacing: -0.2,
              }}
            >
              miro
            </span>
          </button>

          <div
            style={{ width: 1, height: 22, background: "rgba(44,36,22,0.10)" }}
          />

          {/* Board name */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              style={{
                width: 26,
                height: 26,
                borderRadius: 3,
                background: "#f5ecda",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid rgba(44,36,22,0.10)",
              }}
            >
              <Layers style={{ width: 13, height: 13, color: "#d97642" }} />
            </div>
            <span
              style={{
                fontFamily: font,
                fontSize: 13,
                fontWeight: 700,
                color: "#2c2416",
                letterSpacing: 0.1,
              }}
            >
              Board chưa đặt tên
            </span>
            <button
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 24,
                height: 24,
                border: "none",
                background: "transparent",
                cursor: "pointer",
                borderRadius: 3,
                color: "#8b7355",
              }}
            >
              <MoreHorizontal style={{ width: 14, height: 14 }} />
            </button>
          </div>
        </div>

        {/* Right */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {/* Collaborator avatars */}
          <div style={{ display: "flex", alignItems: "center" }}>
            {presenceLoading ? (
              <div
                style={{
                  padding: "4px 10px",
                  borderRadius: 999,
                  background: "#f5e6d3",
                  border: "1px solid rgba(44,36,22,0.12)",
                  fontFamily: font,
                  fontWeight: 600,
                  fontSize: 11,
                  color: "#8b7355",
                }}
              >
                Dang tai...
              </div>
            ) : presenceUsers.length === 0 ? (
              <div
                style={{
                  padding: "4px 10px",
                  borderRadius: 999,
                  background: "#f5e6d3",
                  border: "1px solid rgba(44,36,22,0.12)",
                  fontFamily: font,
                  fontWeight: 600,
                  fontSize: 11,
                  color: "#8b7355",
                }}
              >
                Chua co nguoi tham gia
              </div>
            ) : (
              presenceUsers.map((user, i) => {
                const roleLabel = user.role === "viewer" ? "Xem" : "Sua";
                return (
                  <div
                    key={user.id}
                    title={`${user.isLocal ? "Ban" : user.name} · ${roleLabel}`}
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: user.color,
                      border: "2px solid #fdf8f3",
                      marginLeft: i > 0 ? -6 : 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: font,
                      fontWeight: 700,
                      fontSize: 11,
                      color: "#fff",
                      cursor: "pointer",
                      position: "relative",
                    }}
                  >
                    {(user.isLocal ? "B" : user.name[0])?.toUpperCase()}
                    <span
                      style={{
                        position: "absolute",
                        bottom: -2,
                        right: -2,
                        width: 12,
                        height: 12,
                        borderRadius: "50%",
                        background: "#fdf8f3",
                        border: "1px solid rgba(44,36,22,0.12)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 8,
                        fontWeight: 800,
                        color: roleLabel === "Sua" ? "#d97642" : "#8b7355",
                      }}
                    >
                      {roleLabel === "Sua" ? "S" : "X"}
                    </span>
                  </div>
                );
              })
            )}
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: "50%",
                background: "#f5e6d3",
                border: "2px solid #fdf8f3",
                marginLeft: presenceUsers.length > 0 ? -6 : 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <Users style={{ width: 13, height: 13, color: "#8b7355" }} />
            </div>
          </div>

          {/* Action group */}
          <div
            style={{
              display: "flex",
              background: "#f5e6d3",
              borderRadius: 4,
              padding: 3,
              gap: 1,
              border: "1px solid rgba(44,36,22,0.10)",
            }}
          >
            {[
              { title: "Bình luận", Icon: MessageSquare },
              { title: "AI Trợ lý", Icon: Sparkles },
              { title: "Video call", Icon: Video },
            ].map(({ title, Icon }) => (
              <button
                key={title}
                title={title}
                style={{
                  padding: "5px 7px",
                  border: "none",
                  background: "transparent",
                  borderRadius: 3,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  color: "#6b5d4f",
                  transition: "all 0.12s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "#fdf8f3";
                  (e.currentTarget as HTMLElement).style.color = "#d97642";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    "transparent";
                  (e.currentTarget as HTMLElement).style.color = "#6b5d4f";
                }}
              >
                <Icon style={{ width: 14, height: 14 }} />
              </button>
            ))}
          </div>

          {/* Export */}
          <button
            onClick={() => {
              console.log("todo: export ");
            }}
            title="Xuất file"
            style={btnBase}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#f5e6d3";
              (e.currentTarget as HTMLElement).style.borderColor =
                "rgba(44,36,22,0.22)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#fdf8f3";
              (e.currentTarget as HTMLElement).style.borderColor =
                "rgba(44,36,22,0.14)";
            }}
          >
            <Download style={{ width: 13, height: 13 }} />
            <span>Xuất file</span>
          </button>

          {/* Present */}
          <button
            style={btnBase}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#f5e6d3";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#fdf8f3";
            }}
          >
            <Play style={{ width: 13, height: 13 }} />
            <span>Trình bày</span>
          </button>

          {/* Share */}
          <button
            style={{
              ...btnBase,
              background: "#d97642",
              color: "#fff",
              border: "none",
              boxShadow: "0 3px 10px rgba(44,36,22,0.20)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#b85e30";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#d97642";
            }}
          >
            <Share2 style={{ width: 13, height: 13 }} />
            <span>Chia sẻ</span>
          </button>
        </div>
      </header>

      {/* ── Canvas ── */}
      <div style={{ flex: 1, position: "relative", minHeight: 0 }}>
        <TldrawWrapper
          boardId={boardId}
          onPresenceChange={handlePresenceChange}
        />
      </div>
    </div>
  );
}
