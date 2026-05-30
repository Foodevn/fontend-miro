"use client";

import { useEffect, useRef, useState } from "react";
import { Tldraw, Editor } from "tldraw";
import "tldraw/tldraw.css";
import * as Y from "yjs";
import { createClient } from "@/utils/supabase/client";
import { SocketIOProvider } from "@/lib/yjs/SocketIOProvider";
import PresenceCursors from "./PresenceCursors";
import type { Awareness } from "y-protocols/awareness";

interface TldrawWrapperProps {
  boardId: string;
}

export default function TldrawWrapper({ boardId }: TldrawWrapperProps) {
  const docRef = useRef<Y.Doc | null>(null);
  const providerRef = useRef<SocketIOProvider | null>(null);
  const editorRef = useRef<Editor | null>(null);
  const [editor, setEditor] = useState<Editor | null>(null);
  const [awareness, setAwareness] = useState<Awareness | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [userData, setUserData] = useState<{ name: string; avatar?: string; id: string } | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function init() {
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();

      if (!session?.access_token || cancelled) return;

      // Fetch user profile
      const { data: profile } = await supabase
        .from("users")
        .select("id, full_name, avatar_url")
        .eq("id", session.user.id)
        .single();

      if (!cancelled) {
        setUserData({
          id: session.user.id,
          name:
            profile?.full_name ||
            session.user.email?.split("@")[0] ||
            "Anonymous",
          avatar: profile?.avatar_url,
        });
      }

      const doc = new Y.Doc();
      const provider = new SocketIOProvider(boardId, doc, session.access_token);

      docRef.current = doc;
      providerRef.current = provider;

      if (!cancelled) {
        setAwareness(provider.awareness);
        setIsReady(true);
      }
    }

    init();

    return () => {
      cancelled = true;
      if (providerRef.current) {
        providerRef.current.destroy();
        providerRef.current = null;
      }
      if (docRef.current) {
        docRef.current.destroy();
        docRef.current = null;
      }
      setAwareness(null);
      setIsReady(false);
    };
  }, [boardId]);

  // Update awareness when userData is available
  useEffect(() => {
    if (providerRef.current && userData) {
      const colors = [
        "#e57373",
        "#64b5f6",
        "#81c784",
        "#ffb74d",
        "#ba68c8",
        "#4dd0e1",
        "#d97642",
        "#7b8c5d",
        "#5d7b8c",
      ];
      // Use a consistent color based on user ID
      const charSum = userData.id
        .split("")
        .reduce((acc, char) => acc + char.charCodeAt(0), 0);
      const color = colors[charSum % colors.length];

      providerRef.current.awareness.setLocalStateField("user", {
        name: userData.name,
        avatar: userData.avatar,
        color: color,
        userId: userData.id,
      });
    }
  }, [userData, isReady]);

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!editorRef.current || !providerRef.current) return;
    // Convert screen pixel coords → tldraw page coords
    const pagePoint = editorRef.current.screenToPage({
      x: e.clientX,
      y: e.clientY,
    });
    providerRef.current.awareness.setLocalStateField("cursor", {
      x: pagePoint.x,
      y: pagePoint.y,
    });
  };

  const handleMount = (editorInstance: Editor) => {
    setEditor(editorInstance);
    editorRef.current = editorInstance;
    const doc = docRef.current;
    if (!doc) return;

    const tldrawMap = doc.getMap("tldraw");

    // Listen for local user changes and sync to Yjs doc
    const cleanupStore = editorInstance.store.listen(
      () => {
        const documentStore: Record<string, any> = {};

        // Use allRecords() for a more stable way to get data across tldraw versions
        editorInstance.store.allRecords().forEach((r) => {
          if (
            !(
              r.typeName === "instance" ||
              r.typeName === "camera" ||
              r.typeName === "pointer" ||
              r.typeName === "instance_page_state" ||
              r.typeName === "instance_presence"
            )
          ) {
            documentStore[r.id] = r;
          }
        });

        doc.transact(() => {
          tldrawMap.set(
            "snapshot",
            JSON.stringify({
              store: documentStore,
              schema: editorInstance.store.schema.serialize(),
            }),
          );
        }, "local");
      },
      { source: "user", scope: "document" },
    );

    // Listen for remote Yjs doc changes and apply to tldraw
    const observer = (
      event: Y.YMapEvent<unknown>,
      transaction: Y.Transaction,
    ) => {
      if (transaction.origin !== "local") {
        const snapshotStr = tldrawMap.get("snapshot") as string | undefined;
        if (snapshotStr) {
          try {
            const parsed = JSON.parse(snapshotStr);

            // Keep local session-specific records (camera, zoom, etc.)
            const sessionRecords = editorInstance.store.allRecords().filter(
              (r) =>
                r.typeName === "instance" ||
                r.typeName === "camera" ||
                r.typeName === "pointer" ||
                r.typeName === "instance_page_state" ||
                r.typeName === "instance_presence",
            );

            editorInstance.store.mergeRemoteChanges(() => {
              editorInstance.loadSnapshot(parsed);
              // Restore session records so we don't jump to someone else's camera
              editorInstance.store.put(sessionRecords);
            });
          } catch (err) {
            console.error(
              "[TldrawWrapper] Failed to parse remote snapshot:",
              err,
            );
          }
        }
      }
    };
    tldrawMap.observe(observer);


    return () => {
      cleanupStore();
      tldrawMap.unobserve(observer);
    };
  };

  if (!isReady) {
    return (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#fdf8f3',
          fontFamily: 'var(--font-mcm)',
          color: '#8b7355',
          fontSize: 14,
        }}
      >
        Connecting to collaboration server...
      </div>
    );
  }

  return (
    <div
      style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}
      onPointerMove={handlePointerMove}
    >
      <Tldraw onMount={handleMount} />
      {awareness && editor && (
        <PresenceCursors awareness={awareness} editor={editor} />
      )}
    </div>
  );
}
