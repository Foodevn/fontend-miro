"use client";

import { useEffect, useState } from "react";
import type { Awareness } from "y-protocols/awareness";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { Editor } from "tldraw";

interface UserPresence {
  clientId: number;
  userId?: string;
  name: string;
  avatar?: string;
  color: string;
  cursor: { x: number; y: number } | null;
}

interface PresenceCursorsProps {
  awareness: Awareness;
  editor: Editor;
}

export default function PresenceCursors({ awareness, editor }: PresenceCursorsProps) {
  const [users, setUsers] = useState<UserPresence[]>([]);

  useEffect(() => {
    const updateUsers = () => {
      const states = awareness.getStates();
      const localClientId = awareness.clientID;
      const result: UserPresence[] = [];

      states.forEach((state, clientId) => {
        if (clientId === localClientId) return;
        console.log(`[PresenceCursors] Found remote user ${clientId}:`, state);
        const user = state.user as
          | { name?: string; color?: string; userId?: string; avatar?: string }
          | undefined;
        const cursor = state.cursor as { x: number; y: number } | null | undefined;

        let screenCursor = null;
        if (cursor) {
          try {
            // pageToViewport: tldraw page coords → pixel coords relative to the canvas element
            const point = editor.pageToViewport(cursor);
            screenCursor = { x: Math.round(point.x), y: Math.round(point.y) };
          } catch (e) {
            console.error("[PresenceCursors] Transformation error:", e);
          }
        }

        result.push({
          clientId,
          userId: user?.userId,
          name: user?.name || "Anonymous",
          avatar: user?.avatar,
          color: user?.color || "#999999",
          cursor: screenCursor,
        });
      });

      setUsers(result);
    };

    // Initial load
    updateUsers();

    const handler = () => {
      updateUsers();
    };

    awareness.on("change", handler);

    // Also listen to camera changes (in tldraw store) to keep cursors aligned
    const cleanupStore = editor.store.listen(handler, {
      scope: "session",
    });

    return () => {
      awareness.off("change", handler);
      cleanupStore();
    };
  }, [awareness, editor]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 1000,
        overflow: "hidden",
      }}
    >
      {users.map((user) =>
        user.cursor ? (
          <div
            key={user.clientId}
            style={{
              position: "absolute",
              left: user.cursor.x,
              top: user.cursor.y,
              transition: "left 0.12s ease-out, top 0.12s ease-out",
              pointerEvents: "none",
            }}
          >
            {/* Cursor arrow SVG */}
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{
                filter: "drop-shadow(1px 1px 1px rgba(0,0,0,0.3))",
              }}
            >
              <path
                d="M5 3L19 12L12 13.5L9 20L5 3Z"
                fill={user.color}
                stroke="white"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            {/* Name label & Avatar */}
            <div
              style={{
                position: "absolute",
                left: 16,
                top: 16,
                background: user.color,
                color: "#ffffff",
                fontSize: 11,
                fontWeight: 600,
                fontFamily: "var(--font-mcm), Inter, system-ui, sans-serif",
                padding: "2px 8px 2px 4px",
                borderRadius: 20,
                whiteSpace: "nowrap",
                lineHeight: "20px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              {user.avatar ? (
                <ImageWithFallback
                  src={user.avatar}
                  alt={user.name}
                  width={16}
                  height={16}
                  style={{
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "1px solid rgba(255,255,255,0.4)",
                  }}
                />
              ) : (
                <div
                  style={{
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.2)",
                    fontSize: 8,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {user.name.charAt(0).toUpperCase()}
                </div>
              )}
              {user.name}
            </div>
          </div>
        ) : null,
      )}
    </div>
  );
}
