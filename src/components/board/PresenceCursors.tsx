"use client";

import { useEffect, useState } from "react";
import type { Awareness } from "y-protocols/awareness";

interface UserPresence {
  clientId: number;
  userId?: string;
  name: string;
  color: string;
  cursor: { x: number; y: number } | null;
}

interface PresenceCursorsProps {
  awareness: Awareness;
}

export default function PresenceCursors({ awareness }: PresenceCursorsProps) {
  const [users, setUsers] = useState<UserPresence[]>([]);

  useEffect(() => {
    const updateUsers = () => {
      const states = awareness.getStates();
      const localClientId = awareness.clientID;
      const result: UserPresence[] = [];

      states.forEach((state, clientId) => {
        if (clientId === localClientId) return;
        const user = state.user as
          | { name?: string; color?: string; userId?: string }
          | undefined;
        const cursor = state.cursor as { x: number; y: number } | null | undefined;

        result.push({
          clientId,
          userId: user?.userId,
          name: user?.name || 'Anonymous',
          color: user?.color || '#999999',
          cursor: cursor ?? null,
        });
      });

      setUsers(result);
    };

    // Initial load
    updateUsers();

    const handler = () => {
      updateUsers();
    };

    awareness.on('change', handler);

    return () => {
      awareness.off('change', handler);
    };
  }, [awareness]);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 1000,
        overflow: 'hidden',
      }}
    >
      {users.map((user) =>
        user.cursor ? (
          <div
            key={user.clientId}
            style={{
              position: 'absolute',
              left: user.cursor.x,
              top: user.cursor.y,
              transition: 'left 0.12s ease-out, top 0.12s ease-out',
              pointerEvents: 'none',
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
                filter: 'drop-shadow(1px 1px 1px rgba(0,0,0,0.3))',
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
            {/* Name label */}
            <div
              style={{
                position: 'absolute',
                left: 16,
                top: 16,
                background: user.color,
                color: '#ffffff',
                fontSize: 11,
                fontWeight: 600,
                fontFamily: 'var(--font-mcm), Inter, system-ui, sans-serif',
                padding: '2px 6px',
                borderRadius: 4,
                whiteSpace: 'nowrap',
                lineHeight: '16px',
                boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
              }}
            >
              {user.name}
            </div>
          </div>
        ) : null
      )}
    </div>
  );
}
