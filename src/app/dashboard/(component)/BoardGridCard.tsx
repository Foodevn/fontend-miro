import { useState } from "react";
import { C } from "@/components/clay/color";
import { shadows } from "@/components/clay/ClayElements";
import { MoreVertical, Star } from "lucide-react";
import { RenameBoardModal } from "./RenameBoardModal";
import { ConfirmDeleteModal } from "./ConfirmDeleteModal";
import { BoardMenu } from "./BoardMenu";
import { Board } from "@/type/Board";

const smooth = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";
const font = "var(--font-mcm)";

export function BoardGridCard({
  board,
  onClick,
  onDelete,
  onRename,
  starred,
  onToggleStar,
}: {
  board: Board;
  onClick: () => void;
  onDelete?: (id: string) => void | Promise<void>;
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
        background: C.white,
        borderRadius: 6,
        border: `1px solid rgba(44,36,22,${hov ? "0.14" : "0.08"})`,
        boxShadow: hov ? shadows.cardHover : shadows.card,
        transition: `background 0.22s ${smooth}, box-shadow 0.22s ${smooth}, border-color 0.22s ${smooth}`,
        cursor: "pointer",
        overflow: "visible",
        position: "relative",
      }}
    >
      {/* Thumbnail */}
      <div
        style={{
          height: 110,
          background: board.color,
          position: "relative",
          borderRadius: "6px 6px 0 0",
          overflow: "hidden",
        }}
      >
        <span
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            fontSize: 32,
            opacity: 0.6,
          }}
        >
          {board.emoji}
        </span>

        {/* Hover actions overlay */}
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            position: "absolute",
            top: 7,
            right: 7,
            display: "flex",
            gap: 4,
            opacity: hov ? 1 : 0,
            transition: `opacity 0.16s ease`,
          }}
        >
          <button
            onClick={handleToggleStar}
            style={{
              width: 26,
              height: 26,
              borderRadius: 3,
              border: "none",
              cursor: "pointer",
              background: isStarred ? "#fef3e2" : "rgba(253,248,243,0.88)",
              backdropFilter: "blur(4px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 2px 6px rgba(44,36,22,0.14)",
            }}
          >
            <Star
              style={{
                width: 12,
                height: 12,
                color: isStarred ? C.mustard : C.muted,
                fill: isStarred ? C.mustard : "none",
              }}
            />
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              width: 26,
              height: 26,
              borderRadius: 3,
              border: "none",
              cursor: "pointer",
              background: menuOpen ? C.bgLight : "rgba(253,248,243,0.88)",
              backdropFilter: "blur(4px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 2px 6px rgba(44,36,22,0.14)",
            }}
          >
            <MoreVertical
              style={{
                width: 12,
                height: 12,
                color: menuOpen ? C.terra : C.muted,
              }}
            />
          </button>
        </div>
      </div>

      <div
        style={{
          padding: "12px 14px",
          borderTop: `1px solid rgba(44,36,22,0.06)`,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontWeight: 700,
            fontSize: 13,
            color: C.ink,
            marginBottom: 3,
          }}
        >
          {board.name}
        </div>
        <div
          style={{
            fontFamily: font,
            fontWeight: 400,
            fontSize: 11,
            color: C.muted,
            letterSpacing: 0.2,
          }}
        >
          {board.date} · {board.owner}
        </div>
      </div>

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
          onConfirm={() => {
            if (board.id && onDelete) {
              try {
                void onDelete(board.id);
              } catch (err) {
                console.warn(err);
              }
            }
            setConfirmDel(false);
          }}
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
  );
}
