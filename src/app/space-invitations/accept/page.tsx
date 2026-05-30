import { Suspense } from "react";
import { C } from "@/components/clay/color";
import { ClayBg, ClayCard } from "@/components/clay/ClayElements";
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
        position: "relative",
      }}
    >
      <ClayBg />
      <div style={{ width: "100%", maxWidth: 420, position: "relative", zIndex: 1 }}>
        <ClayCard padding="32px 28px">
          <div
            style={{
              padding: "20px 0",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                border: `3px solid ${C.bgLight}`,
                borderTop: `3px solid ${C.terra}`,
                borderRadius: "50%",
                animation: "spin 0.8s linear infinite",
              }}
            />
            <p style={{ margin: 0, fontSize: 13, color: C.muted, fontWeight: 500 }}>
              Dang tai...
            </p>
          </div>
        </ClayCard>
      </div>
      <style>{`
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}</style>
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
