"use client";

import { Tldraw, Editor } from "tldraw";
import "tldraw/tldraw.css";

export default function TldrawWrapper() {
  const handleMount = (editor: Editor) => {
    // Truy cập editor API ở đây
    console.log("Editor ready:", editor);

    // 1. Chỉ lưu DB khi user vẽ, không lưu khi nhận sync từ người khác
    const cleanupSave = editor.store.listen(
      () => {
        // debouncedSave(editor, boardId);
        console.log(editor.getSnapshot().document);
      },
      { source: "user", scope: "document" },
    ); // document = shapes + pages

    return () => cleanupSave();
  };

  return <Tldraw onMount={handleMount} />;
}
