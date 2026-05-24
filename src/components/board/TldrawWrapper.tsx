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
  const [awareness, setAwareness] = useState<Awareness | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function init() {
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();

      if (!session?.access_token || cancelled) return;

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

  const handleMount = (editor: Editor) => {
    editorRef.current = editor;
    const doc = docRef.current;
    if (!doc) return;

    const tldrawMap = doc.getMap('tldraw');

    // Listen for local user changes and sync to Yjs doc
    const cleanupStore = editor.store.listen(
      () => {
        const snapshot = editor.getSnapshot();
        doc.transact(() => {
          tldrawMap.set('snapshot', JSON.stringify(snapshot));
        }, 'local');
      },
      { source: 'user', scope: 'document' }
    );

    // Listen for remote Yjs doc changes and apply to tldraw
    const observer = (event: Y.YMapEvent<unknown>, transaction: Y.Transaction) => {
      if (transaction.origin !== 'local') {
        const snapshotStr = tldrawMap.get('snapshot') as string | undefined;
        if (snapshotStr) {
          try {
            const parsed = JSON.parse(snapshotStr);
            editor.store.mergeRemoteChanges(() => {
              editor.loadSnapshot(parsed);
            });
          } catch (err) {
            console.error('[TldrawWrapper] Failed to parse remote snapshot:', err);
          }
        }
      }
    };
    tldrawMap.observe(observer);

    // Set awareness local state with user info
    if (providerRef.current) {
      const colors = ['#e57373', '#64b5f6', '#81c784', '#ffb74d', '#ba68c8', '#4dd0e1'];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      providerRef.current.awareness.setLocalStateField('user', {
        name: 'User',
        color: randomColor,
      });
    }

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
    <div style={{ position: 'fixed', inset: 0 }}>
      <Tldraw onMount={handleMount} />
      {awareness && <PresenceCursors awareness={awareness} />}
    </div>
  );
}
