"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ClayBg, ClayBtn, shadows } from "@/components/clay/ClayElements";
import { C } from "@/components/clay/color";
import {
  Users,
  Calendar,
  Lock,
  Globe,
  ArrowLeft,
  CheckCircle,
  Crown,
  Shield,
} from "lucide-react";

/* ─── Mock data ──────────────────────────────────────────────────────────── */
const mockBoards: Record<
  string,
  {
    name: string;
    emoji: string;
    description: string;
    gradient: string;
    owner: string;
    ownerRole: string;
    ownerColor: string;
    ownerInitial: string;
    members: number;
    created: string;
    visibility: "public" | "team";
    tags: string[];
  }
> = {
  "sprint-q2": {
    name: "Sprint Roadmap Q2",
    emoji: "🚀",
    description:
      "Lộ trình phát triển sản phẩm quý 2, bao gồm các tính năng mới và cải tiến hiệu suất.",
    gradient: C.steel,
    owner: "Alice Nguyễn",
    ownerRole: "Product Manager",
    ownerColor: C.coral,
    ownerInitial: "A",
    members: 8,
    created: "12/04/2026",
    visibility: "team",
    tags: ["Sản phẩm", "Sprint", "Q2"],
  },
  "ux-research": {
    name: "UX Research Notes",
    emoji: "🔍",
    description:
      "Ghi chú và phân tích từ các buổi nghiên cứu người dùng, hành vi và điểm đau.",
    gradient: C.olive,
    owner: "Bob Trần",
    ownerRole: "UX Designer",
    ownerColor: C.steel,
    ownerInitial: "B",
    members: 5,
    created: "03/05/2026",
    visibility: "public",
    tags: ["UX", "Nghiên cứu", "Người dùng"],
  },
  "ai-playground": {
    name: "AI Playground",
    emoji: "🤖",
    description:
      "Không gian thử nghiệm các ý tưởng tích hợp AI vào sản phẩm và quy trình làm việc.",
    gradient: C.mustard,
    owner: "Hoàng Phúc",
    ownerRole: "Tech Lead",
    ownerColor: C.terra,
    ownerInitial: "H",
    members: 12,
    created: "01/05/2026",
    visibility: "team",
    tags: ["AI", "Thử nghiệm", "Sáng tạo"],
  },
};

const fallbackBoard = {
  name: "Board chưa đặt tên",
  emoji: "🎨",
  description: "Một không gian làm việc cộng tác dành cho nhóm của bạn.",
  gradient: C.teak,
  owner: "Thành viên nhóm",
  ownerRole: "Chủ board",
  ownerColor: C.mustard,
  ownerInitial: "T",
  members: 3,
  created: "10/05/2026",
  visibility: "team" as const,
  tags: ["Workspace"],
};

const font = "var(--font-mcm)";
const smooth = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";

/* ─── Stat Chip ──────────────────────────────────────────────────────────── */
function StatChip({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
        padding: "6px 13px",
        borderRadius: 3,
        background: C.bgLight,
        border: `1px solid rgba(44,36,22,0.10)`,
        fontFamily: font,
        fontWeight: 600,
        fontSize: 12,
        color: C.inkMid,
        letterSpacing: 0.2,
      }}
    >
      {icon} {label}
    </div>
  );
}

/* ─── Tag ────────────────────────────────────────────────────────────────── */
function Tag({ label }: { label: string }) {
  return (
    <span
      style={{
        padding: "3px 10px",
        borderRadius: 2,
        background: C.mustardLight,
        border: `1px solid rgba(44,36,22,0.10)`,
        fontFamily: font,
        fontWeight: 700,
        fontSize: 11,
        color: C.inkMid,
        letterSpacing: 0.5,
        textTransform: "uppercase",
      }}
    >
      {label}
    </span>
  );
}

/* ─── BoardInvite ────────────────────────────────────────────────────────── */
export default function BoardInvite() {
  const { board_id } = useParams<{ board_id: string }>();
  const router = useRouter();
  const board =
    board_id && mockBoards[board_id] ? mockBoards[board_id] : fallbackBoard;

  const [joined, setJoined] = useState(false);
  const [loading, setLoading] = useState(false);
  const [declined, setDeclined] = useState(false);

  function handleJoin() {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setJoined(true);
      setTimeout(() => router.push("/dashboard"), 1500);
    }, 1200);
  }
  function handleDecline() {
    setDeclined(true);
    setTimeout(() => router.push("/dashboard"), 800);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        fontFamily: font,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px 16px",
        position: "relative",
      }}
    >
      <ClayBg />

      {/* Back button */}
      <div style={{ position: "fixed", top: 20, left: 20, zIndex: 50 }}>
        <button
          onClick={() => router.push("/dashboard")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 7,
            padding: "7px 14px",
            border: `1px solid rgba(44,36,22,0.14)`,
            borderRadius: 3,
            cursor: "pointer",
            background: C.white,
            fontFamily: font,
            fontWeight: 600,
            fontSize: 12,
            color: C.inkMid,
            letterSpacing: 0.3,
            boxShadow: shadows.card,
            transition: `all 0.14s ${smooth}`,
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = C.bgLight;
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = C.white;
          }}
        >
          <ArrowLeft style={{ width: 13, height: 13 }} /> Bảng điều khiển
        </button>
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: 480,
          animation: "mcmIn 0.35s cubic-bezier(0.25,0.46,0.45,0.94) forwards",
        }}
      >
        {/* Color bar */}
        <div style={{ display: "flex", gap: 3, marginBottom: 22 }}>
          {[C.terra, C.mustard, C.olive, C.steel, C.coral].map((c) => (
            <div
              key={c}
              style={{ flex: 1, height: 4, borderRadius: 2, background: c }}
            />
          ))}
        </div>

        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 9,
            marginBottom: 22,
            justifyContent: "center",
          }}
        >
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
              fontSize: 16,
              color: C.ink,
            }}
          >
            miro
          </span>
        </div>

        {/* Main card */}
        <div
          style={{
            background: C.white,
            borderRadius: 6,
            overflow: "hidden",
            border: `1px solid rgba(44,36,22,0.09)`,
            boxShadow:
              "0 12px 40px rgba(44,36,22,0.12), 0 4px 12px rgba(44,36,22,0.07)",
          }}
        >
          {/* Board banner */}
          <div
            style={{
              height: 90,
              background: board.gradient,
              position: "relative",
            }}
          >
            <div style={{ position: "absolute", inset: 0, display: "flex" }}>
              {[0.12, 0.09, 0.06, 0.04, 0.02].map((op, i) => (
                <div
                  key={i}
                  style={{ flex: 1, background: `rgba(255,255,255,${op})` }}
                />
              ))}
            </div>
            <div
              style={{
                position: "absolute",
                bottom: -20,
                left: 24,
                width: 52,
                height: 52,
                borderRadius: 5,
                background: board.gradient,
                border: `3px solid ${C.white}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
              }}
            >
              {board.emoji}
            </div>
          </div>

          <div style={{ padding: "30px 24px 24px" }}>
            {/* Header */}
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                marginBottom: 6,
              }}
            >
              <div>
                <h1
                  style={{
                    fontFamily: font,
                    fontWeight: 800,
                    fontSize: 20,
                    color: C.ink,
                    letterSpacing: -0.2,
                    margin: 0,
                  }}
                >
                  {board.name}
                </h1>
                <p
                  style={{
                    fontFamily: font,
                    fontWeight: 400,
                    fontSize: 12,
                    color: C.muted,
                    marginTop: 4,
                    letterSpacing: 0.2,
                  }}
                >
                  {board.description}
                </p>
              </div>
              <div
                style={{
                  padding: "3px 9px",
                  borderRadius: 2,
                  background:
                    board.visibility === "public" ? "#e8f0ec" : C.steelLight,
                  fontFamily: font,
                  fontWeight: 700,
                  fontSize: 10,
                  color: board.visibility === "public" ? C.olive : C.steel,
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  border: `1px solid rgba(44,36,22,0.09)`,
                  letterSpacing: 0.6,
                  textTransform: "uppercase",
                  flexShrink: 0,
                }}
              >
                {board.visibility === "public" ? (
                  <>
                    <Globe style={{ width: 10, height: 10 }} /> Công khai
                  </>
                ) : (
                  <>
                    <Lock style={{ width: 10, height: 10 }} /> Nhóm
                  </>
                )}
              </div>
            </div>

            {/* Tags */}
            <div
              style={{
                display: "flex",
                gap: 6,
                flexWrap: "wrap",
                marginBottom: 16,
              }}
            >
              {board.tags.map((t) => (
                <Tag key={t} label={t} />
              ))}
            </div>

            {/* Stats */}
            <div
              style={{
                display: "flex",
                gap: 8,
                flexWrap: "wrap",
                marginBottom: 16,
              }}
            >
              <StatChip
                icon={
                  <Users style={{ width: 12, height: 12, color: C.muted }} />
                }
                label={`${board.members} thành viên`}
              />
              <StatChip
                icon={
                  <Calendar style={{ width: 12, height: 12, color: C.muted }} />
                }
                label={`Tạo ngày ${board.created}`}
              />
            </div>

            {/* Owner */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 12px",
                background: C.bgLight,
                borderRadius: 4,
                border: `1px solid rgba(44,36,22,0.08)`,
                marginBottom: 20,
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: "50%",
                  background: board.ownerColor,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: font,
                  fontWeight: 700,
                  fontSize: 14,
                  color: "#fff",
                  flexShrink: 0,
                }}
              >
                {board.ownerInitial}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <span
                    style={{
                      fontFamily: font,
                      fontWeight: 700,
                      fontSize: 13,
                      color: C.ink,
                    }}
                  >
                    {board.owner}
                  </span>
                  <div
                    style={{
                      padding: "2px 7px",
                      borderRadius: 2,
                      background: C.mustardLight,
                      fontFamily: font,
                      fontWeight: 700,
                      fontSize: 10,
                      color: C.inkMid,
                      display: "flex",
                      alignItems: "center",
                      gap: 3,
                      border: `1px solid rgba(44,36,22,0.09)`,
                      letterSpacing: 0.5,
                      textTransform: "uppercase",
                    }}
                  >
                    <Crown style={{ width: 9, height: 9 }} /> Chủ sở hữu
                  </div>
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
                  {board.ownerRole}
                </div>
              </div>
            </div>

            {/* Invite notice */}
            <div
              style={{
                padding: "10px 14px",
                background: "#e8f0ec",
                border: `1px solid rgba(74,124,89,0.20)`,
                borderRadius: 4,
                marginBottom: 20,
                fontFamily: font,
                fontWeight: 500,
                fontSize: 13,
                color: C.olive,
                display: "flex",
                alignItems: "center",
                gap: 8,
                lineHeight: 1.5,
              }}
            >
              <Shield style={{ width: 14, height: 14, flexShrink: 0 }} />
              Bạn được mời với vai trò <strong>Biên tập viên</strong> — có thể
              chỉnh sửa board
            </div>

            {/* Actions */}
            {!joined && !declined ? (
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <ClayBtn
                  variant="primary"
                  size="md"
                  onClick={handleJoin}
                  disabled={loading}
                  style={{ flex: 1 } as React.CSSProperties}
                >
                  {loading ? (
                    <>
                      <span
                        style={{
                          animation: "mcmSpin 0.7s linear infinite",
                          display: "inline-block",
                        }}
                      >
                        ✦
                      </span>{" "}
                      Đang tham gia…
                    </>
                  ) : (
                    "Tham gia board"
                  )}
                </ClayBtn>
                <ClayBtn variant="ghost" size="md" onClick={handleDecline}>
                  Từ chối
                </ClayBtn>
              </div>
            ) : joined ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  padding: "12px 16px",
                  background: "#e8f0ec",
                  borderRadius: 4,
                  border: `1px solid rgba(74,124,89,0.20)`,
                  fontFamily: font,
                  fontWeight: 700,
                  fontSize: 14,
                  color: C.olive,
                  animation: "mcmIn 0.3s ease forwards",
                }}
              >
                <CheckCircle style={{ width: 18, height: 18 }} />
                Đã tham gia thành công! Đang chuyển hướng...
              </div>
            ) : (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  padding: "12px 16px",
                  background: C.bgLight,
                  borderRadius: 4,
                  border: `1px solid rgba(44,36,22,0.10)`,
                  fontFamily: font,
                  fontWeight: 600,
                  fontSize: 13,
                  color: C.muted,
                }}
              >
                Bạn đã từ chối lời mời. Đang chuyển về trang chủ...
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <p
          style={{
            textAlign: "center",
            marginTop: 16,
            fontFamily: font,
            fontWeight: 400,
            fontSize: 11,
            color: C.muted,
            letterSpacing: 0.3,
          }}
        >
          🔒 Link invite hợp lệ trong 7 ngày · Được tạo bởi {board.owner}
        </p>
      </div>

      <style>{`
        @keyframes mcmIn   { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes mcmSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
