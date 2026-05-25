"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ClayBg, ClayBtn } from "@/components/clay/ClayElements";
import { C } from "@/components/clay/color";

const font = "var(--font-mcm)";

type Status = "loading" | "success" | "error" | "unauth";

export default function AcceptSpaceInviteClient() {
  const router = useRouter();
  const params = useSearchParams();
  const token = params.get("token");

  const [status, setStatus] = useState<Status>("loading");
  const [message, setMessage] = useState("Dang xu ly loi moi...");
  const [spaceId, setSpaceId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function acceptInvite() {
      if (!token) {
        setStatus("error");
        setMessage("Lien ket khong hop le.");
        return;
      }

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

        if (!active) return;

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
        setMessage("Da tham gia khong gian thanh cong.");
        setSpaceId(payload?.spaceId ?? null);
      } catch {
        if (!active) return;
        setStatus("error");
        setMessage("Khong the tham gia vao luc nay.");
      }
    }

    void acceptInvite();

    return () => {
      active = false;
    };
  }, [token]);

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
          background: C.white,
          borderRadius: 8,
          border: `1px solid rgba(44,36,22,0.12)`,
          boxShadow:
            "0 24px 64px rgba(44,36,22,0.24), 0 8px 20px rgba(44,36,22,0.12)",
          padding: "24px 22px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: 18,
            fontWeight: 800,
            color: C.ink,
            letterSpacing: -0.3,
          }}
        >
          Tham gia khong gian
        </h1>
        <p
          style={{
            margin: "10px 0 18px",
            fontSize: 12,
            color: C.muted,
          }}
        >
          {message}
        </p>
        {status === "loading" && (
          <div
            style={{
              fontSize: 12,
              color: C.terra,
              fontWeight: 700,
              letterSpacing: 0.4,
            }}
          >
            Dang xu ly...
          </div>
        )}
        {status === "success" && (
          <ClayBtn
            variant="primary"
            size="sm"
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
            size="sm"
            onClick={() => router.push("/login")}
          >
            Dang nhap
          </ClayBtn>
        )}
        {status === "error" && (
          <ClayBtn
            variant="ghost"
            size="sm"
            onClick={() => router.push("/dashboard")}
          >
            Quay lai dashboard
          </ClayBtn>
        )}
      </div>
    </div>
  );
}
