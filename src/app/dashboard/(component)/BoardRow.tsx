import { Star, MoreVertical } from "lucide-react";
import { useState } from "react";
import { shadows } from "@/components/clay/ClayElements";
import { C } from "@/components/clay/color";
import { Board } from "@/type/Board";
import { BoardMenu } from "./BoardMenu";
import { ConfirmDeleteModal } from "./ConfirmDeleteModal";
import { RenameBoardModal } from "./RenameBoardModal";

const font = "var(--font-mcm)";
const smooth = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";

export function BoardRow({
  board,
  onClick,
  onDelete,
  onRename,
  starred,
  onToggleStar,
}: {
  board: Board;
  onClick: () => void;
  onDelete: (id: string) => void;
  onRename?: (id: string, nextName: string) => void | Promise<void>;
  starred?: boolean;
  onToggleStar?: (id: string) => void;
}) {
  const [hov, setHov] = useState(false);
  const [localStarred, setLocalStarred] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const [confirmDel, setConfirmDel] = useState(false);

  const [boardName, setBoardName] = useState(board.name);
  const isStarred = typeof starred === "boolean" ? starred : localStarred;

  const handleToggleStar = () => {
    if (board.id && onToggleStar) {
      onToggleStar(board.id);
      return;
    }
    setLocalStarred((value) => !value);
  };
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        background: hov ? C.bgLight : C.white,
        borderRadius: 4,
        padding: "13px 18px",
        border: `1px solid rgba(44,36,22,${hov ? "0.12" : "0.07"})`,
        boxShadow: hov ? shadows.cardHover : shadows.card,
        transition: `background 0.18s ${smooth}, box-shadow 0.18s ${smooth}, border-color 0.18s ${smooth}`,
        cursor: "pointer",
      }}
    >
      {/* Color dot */}
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 4,
          flexShrink: 0,
          background: board.color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 18,
          color: C.white,
          border: `1px solid rgba(44,36,22,0.10)`,
        }}
      >
        {board.emoji}
      </div>

      {/* Name */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontFamily: font,
            fontWeight: 700,
            fontSize: 14,
            color: C.ink,
            marginBottom: 2,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {board.name}
        </div>
        <div
          style={{
            fontFamily: font,
            fontWeight: 400,
            fontSize: 12,
            color: C.muted,
            letterSpacing: 0.2,
          }}
        >
          Chỉnh bởi {board.modifier} · {board.date}
        </div>
      </div>

      {/* Owner */}
      <div
        style={{ display: "flex", alignItems: "center", gap: 7, minWidth: 110 }}
        className="col-owner"
      >
        <div
          style={{
            width: 26,
            height: 26,
            borderRadius: "50%",
            background: C.terra,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: font,
            fontWeight: 700,
            fontSize: 11,
            color: "#fff",
          }}
        >
          {board.owner[0]}
        </div>
        <span
          style={{
            fontFamily: font,
            fontWeight: 500,
            fontSize: 13,
            color: C.inkLight,
          }}
        >
          {board.owner}
        </span>
      </div>

      {/* Actions */}
      <div
        style={{ display: "flex", gap: 4 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleToggleStar}
          style={{
            width: 30,
            height: 30,
            borderRadius: 3,
            border: "none",
            cursor: "pointer",
            background: isStarred ? "#fef3e2" : "transparent",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: `all 0.15s ${smooth}`,
          }}
        >
          <Star
            style={{
              width: 14,
              height: 14,
              color: isStarred ? C.mustard : C.muted,
              fill: isStarred ? C.mustard : "none",
            }}
          />
        </button>
        <div style={{ position: "relative" }}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen((v) => !v);
            }}
            style={{
              width: 30,
              height: 30,
              borderRadius: 3,
              border: "none",
              cursor: "pointer",
              background: "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <MoreVertical style={{ width: 14, height: 14, color: C.muted }} />
          </button>

          {false && (
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                position: "absolute",
                right: 0,
                top: 36,
                background: C.white,
                border: `1px solid rgba(44,36,22,0.08)`,
                boxShadow: "0 8px 24px rgba(44,36,22,0.12)",
                borderRadius: 6,
                overflow: "hidden",
                zIndex: 40,
                minWidth: 160,
              }}
            >
              <button
                onClick={() => {
                  setMenuOpen(false);
                  // edit action placeholder
                }}
                style={{
                  display: "block",
                  width: "100%",
                  padding: "8px 12px",
                  background: "transparent",
                  border: "none",
                  textAlign: "left",
                  cursor: "pointer",
                }}
              >
                Sửa
              </button>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  if (!board.id) return;
                  const ok = window.confirm("Bạn có chắc muốn xóa board này?");
                  if (ok) onDelete(board.id!);
                }}
                style={{
                  display: "block",
                  width: "100%",
                  padding: "8px 12px",
                  background: "transparent",
                  border: "none",
                  textAlign: "left",
                  cursor: "pointer",
                  color: C.coral,
                }}
              >
                Xóa
              </button>
            </div>
          )}

          {menuOpen && (
            <div
              style={{ position: "absolute", top: 36, right: 7, zIndex: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <BoardMenu
                onEdit={() => {
                  setMenuOpen(false);
                  setRenaming(true);
                }}
                onDelete={() => {
                  setMenuOpen(false);
                  setConfirmDel(true);
                }}
                onClose={() => setMenuOpen(false)}
              />
            </div>
          )}

          {confirmDel && (
            <ConfirmDeleteModal
              boardName={board.name}
              onConfirm={() => onDelete(board.id!)}
              onCancel={() => setConfirmDel(false)}
            />
          )}
          {renaming && (
            <RenameBoardModal
              currentName={boardName}
              onConfirm={async (name) => {
                try {
                  if (board.id && onRename) {
                    await onRename(board.id, name);
                  }
                } catch (err: unknown) {
                  console.warn(err);
                }
                setBoardName(name);
                setRenaming(false);
              }}
              onCancel={() => setRenaming(false)}
            />
          )}
        </div>
      </div>
    </div>
  );
}
