"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ClayBg, ClayBtn, ClayCard } from "@/components/clay/ClayElements";
import { C } from "@/components/clay/color";

const font = "var(--font-mcm)";

type Status =
  | "loading_preview"
  | "preview"
  | "loading_action"
  | "success"
  | "error"
  | "unauth";

interface PreviewData {
  spaceName: string;
  role: string;
  inviterName: string;
}

export default function AcceptSpaceInviteClient() {
  const router = useRouter();
  const params = useSearchParams();
  const token = params.get("token");

  const [status, setStatus] = useState<Status>("loading_preview");
  const [message, setMessage] = useState("Dang tai thong tin loi moi...");
  const [previewData, setPreviewData] = useState<PreviewData | null>(null);
  const [spaceId, setSpaceId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function fetchPreview() {
      if (!token) {
        setStatus("error");
        setMessage("Lien ket khong hop le.");
        return;
      }

      try {
        const res = await fetch(
          `/api/space-invitations/preview?token=${token}`,
        );
        const payload = await res.json();

        if (!active) return;

        if (!res.ok) {
          setStatus("error");
          setMessage(payload.error || "Khong the tai thong tin loi moi.");
          return;
        }

        setPreviewData(payload);
        setStatus("preview");
      } catch {
        if (!active) return;
        setStatus("error");
        setMessage("Loi ket noi. Vui long thu lai.");
      }
    }

    void fetchPreview();

    return () => {
      active = false;
    };
  }, [token]);

  async function handleAccept() {
    if (!token) return;
    setStatus("loading_action");
    setMessage("Đang chấp nhận lời mời ...");

    try {
      const res = await fetch("/api/space-invitations/accept", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const payload = (await res.json().catch(() => null)) as {
        error?: string;
        spaceId?: string;
      } | null;

      if (res.status === 401) {
        setStatus("unauth");
        setMessage("Ban can dang nhap de tham gia.");
        return;
      }

      if (!res.ok) {
        setStatus("error");
        setMessage(payload?.error || "Khong the tham gia vao luc nay.");
        return;
      }

      setStatus("success");
      setMessage("Đã tham gia thành công .");
      setSpaceId(payload?.spaceId ?? null);
    } catch {
      setStatus("error");
      setMessage("Khong the tham gia vao luc nay.");
    }
  }

  async function handleDecline() {
    if (!token) return;
    setStatus("loading_action");
    setMessage("Dang tu choi loi moi...");

    try {
      const res = await fetch("/api/space-invitations/decline", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });

      if (!res.ok) {
        const payload = await res.json();
        setStatus("error");
        setMessage(payload.error || "Khong the tu choi loi moi.");
        return;
      }

      setStatus("error"); // Use error state to show 'Declined' message
      setMessage("Ban da tu choi loi moi.");
    } catch {
      setStatus("error");
      setMessage("Khong the tu choi loi moi.");
    }
  }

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
      <div
        style={{
          width: "100%",
          maxWidth: 420,
          position: "relative",
          zIndex: 1,
        }}
      >
        <ClayCard padding="32px 28px">
          <h1
            style={{
              margin: 0,
              fontSize: 20,
              fontWeight: 800,
              color: C.ink,
              letterSpacing: -0.5,
              textAlign: "center",
            }}
          >
            Mời tham gia
          </h1>

          <div style={{ marginTop: 20, textAlign: "center" }}>
            {status === "loading_preview" || status === "loading_action" ? (
              <div
                style={{
                  padding: "20px 0",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 12,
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
                <style>{`
                  @keyframes spin { 100% { transform: rotate(360deg); } }
                `}</style>
                <p
                  style={{
                    margin: 0,
                    fontSize: 13,
                    color: C.muted,
                    fontWeight: 500,
                  }}
                >
                  {message}
                </p>
              </div>
            ) : status === "preview" && previewData ? (
              <>
                <div
                  style={{
                    background: C.bgLight,
                    borderRadius: 8,
                    padding: 16,
                    marginBottom: 24,
                    border: `1px dashed rgba(44,36,22,0.15)`,
                  }}
                >
                  <p
                    style={{
                      margin: 0,
                      fontSize: 12,
                      color: C.muted,
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: 1,
                    }}
                  >
                    Khong gian
                  </p>
                  <p
                    style={{
                      margin: "4px 0 0",
                      fontSize: 18,
                      fontWeight: 800,
                      color: C.terra,
                    }}
                  >
                    {previewData.spaceName}
                  </p>
                  <div style={{ marginTop: 12, fontSize: 13, color: C.inkMid }}>
                    <span style={{ fontWeight: 600 }}>
                      {previewData.inviterName}
                    </span>{" "}
                    đã mời bạn tham gia với vai trò{" "}
                    <span style={{ fontWeight: 600 }}>{previewData.role}</span>.
                  </div>
                </div>

                <div
                  style={{ display: "flex", flexDirection: "column", gap: 10 }}
                >
                  <ClayBtn variant="primary" fullWidth onClick={handleAccept}>
                    Chấp nhận lời mời
                  </ClayBtn>
                  <ClayBtn variant="white" fullWidth onClick={handleDecline}>
                    Từ chối
                  </ClayBtn>
                </div>
              </>
            ) : (
              <div style={{ padding: "10px 0" }}>
                <p
                  style={{
                    margin: "0 0 20px",
                    fontSize: 14,
                    color: C.inkMid,
                    lineHeight: 1.5,
                  }}
                >
                  {message}
                </p>

                {status === "success" && (
                  <ClayBtn
                    variant="primary"
                    fullWidth
                    onClick={() =>
                      router.push(
                        spaceId ? `/dashboard?space=${spaceId}` : "/dashboard",
                      )
                    }
                  >
                    Vao dashboard
                  </ClayBtn>
                )}
                {status === "unauth" && (
                  <ClayBtn
                    variant="primary"
                    fullWidth
                    onClick={() =>
                      router.push(
                        `/login?returnTo=${encodeURIComponent(window.location.href)}`,
                      )
                    }
                  >
                    Dang nhap de tiep tuc
                  </ClayBtn>
                )}
                {status === "error" && (
                  <ClayBtn
                    variant="ghost"
                    fullWidth
                    onClick={() => router.push("/dashboard")}
                  >
                    Quay lai dashboard
                  </ClayBtn>
                )}
              </div>
            )}
          </div>
        </ClayCard>
      </div>
    </div>
  );
}
