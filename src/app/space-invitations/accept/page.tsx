import { Suspense } from "react";
import { C } from "@/components/clay/color";
import AcceptSpaceInviteClient from "./AcceptSpaceInviteClient";

const font = "var(--font-mcm)";

function LoadingState() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: C.bg,
        fontFamily: font,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px 16px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 420,
          background: C.white,
          borderRadius: 8,
          border: `1px solid rgba(44,36,22,0.12)`,
          boxShadow:
            "0 24px 64px rgba(44,36,22,0.24), 0 8px 20px rgba(44,36,22,0.12)",
          padding: "24px 22px",
          textAlign: "center",
          color: C.muted,
          fontSize: 12,
          letterSpacing: 0.4,
          fontWeight: 700,
        }}
      >
        Dang xu ly...
      </div>
    </div>
  );
}

export default function AcceptSpaceInvitePage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <AcceptSpaceInviteClient />
    </Suspense>
  );
}
