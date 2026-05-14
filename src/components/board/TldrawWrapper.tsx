"use client";

import { Tldraw, Editor } from "tldraw";
import "tldraw/tldraw.css";

export default function TldrawWrapper() {
  const handleMount = (editor: Editor) => {
    // Truy cập editor API ở đây
    console.log("Editor ready:", editor);
  };
  return <Tldraw onMount={handleMount} />;
}
