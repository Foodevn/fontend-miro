"use client";

import { useRouter } from "next/navigation";
import { ClayBg, ClayBtn } from "@/components/clay/ClayElements";
import { C } from "@/components/clay/color";
import { Home, ArrowLeft, Compass } from "lucide-react";

const font = "var(--font-mcm)";

export default function NotFound() {
  const router = useRouter();

  return (
    <div
      style={{
        minHeight: "100vh",
        fontFamily: font,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px 16px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <ClayBg />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          maxWidth: 520,
          width: "100%",
          animation: "mcmIn 0.4s cubic-bezier(0.25,0.46,0.45,0.94) forwards",
        }}
      >
        {/* Color bar */}
        <div
          style={{
            display: "flex",
            gap: 3,
            justifyContent: "center",
            marginBottom: 28,
          }}
        >
          {[C.terra, C.mustard, C.olive, C.steel, C.coral].map((c) => (
            <div
              key={c}
              style={{ width: 32, height: 5, borderRadius: 2, background: c }}
            />
          ))}
        </div>

        {/* 404 digits — MCM geometric style */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            marginBottom: 28,
          }}
        >
          {["4", "0", "4"].map((char, i) => (
            <div
              key={i}
              style={{
                width: 96,
                height: 106,
                background: [C.terra, C.mustard, C.terra][i],
                borderRadius: 6,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: font,
                fontWeight: 800,
                fontSize: 58,
                color: "#fff",
                letterSpacing: -2,
                boxShadow: "0 8px 24px rgba(44,36,22,0.18)",
                animation: `mcmFloat 3s ease-in-out ${i * 0.25}s infinite alternate`,
              }}
            >
              {char}
            </div>
          ))}
        </div>

        {/* Atomic decoration */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: 24,
          }}
        >
          <svg
            width="64"
            height="64"
            viewBox="0 0 64 64"
            fill="none"
            style={{ opacity: 0.5 }}
          >
            <ellipse
              cx="32"
              cy="32"
              rx="28"
              ry="12"
              stroke={C.olive}
              strokeWidth="1.5"
              transform="rotate(0 32 32)"
            />
            <ellipse
              cx="32"
              cy="32"
              rx="28"
              ry="12"
              stroke={C.olive}
              strokeWidth="1.5"
              transform="rotate(60 32 32)"
            />
            <ellipse
              cx="32"
              cy="32"
              rx="28"
              ry="12"
              stroke={C.olive}
              strokeWidth="1.5"
              transform="rotate(120 32 32)"
            />
            <circle cx="32" cy="32" r="5" fill={C.terra} />
          </svg>
        </div>

        {/* Card */}
        <div
          style={{
            background: C.white,
            borderRadius: 6,
            padding: "32px 28px",
            border: `1px solid rgba(44,36,22,0.09)`,
            boxShadow:
              "0 8px 32px rgba(44,36,22,0.10), 0 2px 8px rgba(44,36,22,0.06)",
          }}
        >
          <h1
            style={{
              fontFamily: font,
              fontWeight: 800,
              fontSize: 24,
              color: C.ink,
              letterSpacing: -0.3,
              margin: "0 0 10px",
            }}
          >
            Trang không tồn tại
          </h1>
          <p
            style={{
              fontFamily: font,
              fontWeight: 400,
              fontSize: 14,
              color: C.inkLight,
              lineHeight: 1.7,
              margin: "0 0 24px",
              letterSpacing: 0.2,
            }}
          >
            Trang bạn đang tìm kiếm đã bị xóa, đổi địa chỉ, hoặc chưa bao giờ
            tồn tại. Hãy thử những gợi ý bên dưới nhé!
          </p>

          {/* Suggestion links */}
          <div
            style={{
              display: "flex",
              gap: 8,
              flexWrap: "wrap",
              justifyContent: "center",
              marginBottom: 22,
            }}
          >
            {[
              { label: "Trang chủ", icon: "🏠", path: "/" },
              { label: "Bảng điều khiển", icon: "📋", path: "/dashboard" },
              { label: "Board mới", icon: "🎨", path: "/board" },
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => router.push(item.path)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "9px 16px",
                  border: `1px solid rgba(44,36,22,0.12)`,
                  borderRadius: 3,
                  cursor: "pointer",
                  background: C.bgLight,
                  fontFamily: font,
                  fontWeight: 600,
                  fontSize: 13,
                  color: C.inkMid,
                  letterSpacing: 0.2,
                  transition: "all 0.14s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    C.mustardLight;
                  (e.currentTarget as HTMLElement).style.color = C.terra;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = C.bgLight;
                  (e.currentTarget as HTMLElement).style.color = C.inkMid;
                }}
              >
                <span>{item.icon}</span> {item.label}
              </button>
            ))}
          </div>

          <div
            style={{
              height: 1,
              background: "rgba(44,36,22,0.08)",
              marginBottom: 22,
            }}
          />

          <div
            style={{
              display: "flex",
              gap: 10,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <ClayBtn
              variant="primary"
              size="md"
              onClick={() => router.push("/")}
            >
              <Home style={{ width: 14, height: 14 }} /> Về trang chủ
            </ClayBtn>
            <ClayBtn variant="ghost" size="md" onClick={() => router.back()}>
              <ArrowLeft style={{ width: 14, height: 14 }} /> Quay lại
            </ClayBtn>
          </div>
        </div>

        <p
          style={{
            marginTop: 18,
            fontFamily: font,
            fontWeight: 400,
            fontSize: 11,
            color: C.muted,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 5,
            letterSpacing: 0.4,
          }}
        >
          <Compass style={{ width: 12, height: 12 }} />
          Mã lỗi 404 · Trang không tìm thấy
        </p>
      </div>

      <style>{`
        @keyframes mcmIn    { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes mcmFloat { from { transform: translateY(0px); } to { transform: translateY(-8px); } }
      `}</style>
    </div>
  );
}
