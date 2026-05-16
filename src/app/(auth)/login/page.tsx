"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import {
  ClayBtn,
  ClayCard,
  ClayInput,
  shadows,
} from "@/components/clay/ClayElements";
import { FloatingToast } from "@/components/clay/FloatingToast";
import { C } from "@/components/clay/color";
import { AtomDecor } from "./AtomDecor";
import { createClient } from "@/utils/supabase/client";

const supabase = createClient();

const font = "var(--font-mcm)";

export default function Login() {
  const router = useRouter();
  const loginTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [googleHov, setGoogleHov] = useState(false);

  const [toast, setToast] = useState<{
    show: boolean;
    message: string;
    tone: "success" | "error" | "info";
  }>(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("toast") === "logout-success") {
        return {
          show: true,
          message: "Đã đăng xuất thành công.",
          tone: "success" as const,
        };
      }
    }

    return {
      show: false,
      message: "",
      tone: "success" as const,
    };
  });

  useEffect(() => {
    let isMounted = true;

    const checkSession = async () => {
      const { data } = await supabase.auth.getUser();
      if (isMounted && data.user) {
        router.replace("/dashboard");
      }
    };

    void checkSession();

    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const toastValue = params.get("toast");

      if (toastValue === "logout-success") {
        if (loginTimer.current) {
          clearTimeout(loginTimer.current);
        }
        loginTimer.current = setTimeout(() => {
          setToast((current) => ({ ...current, show: false }));
        }, 2400);
        router.replace("/login");
      }
    }

    return () => {
      isMounted = false;
      if (loginTimer.current) {
        clearTimeout(loginTimer.current);
      }
    };
  }, [router]);

  const showToast = (
    message: string,
    tone: "success" | "error" | "info" = "success",
  ) => {
    setToast({ show: true, message, tone });
    if (loginTimer.current) {
      clearTimeout(loginTimer.current);
    }
    loginTimer.current = setTimeout(() => {
      setToast((current) => ({ ...current, show: false }));
    }, 2400);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Vui lòng nhập đầy đủ thông tin.");
      showToast("Vui lòng nhập đầy đủ thông tin.", "error");
      return;
    }

    setLoading(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      setError(signInError.message);
      showToast(signInError.message, "error");
      setLoading(false);
      return;
    }

    showToast("Đăng nhập thành công.", "success");
    loginTimer.current = setTimeout(() => {
      router.replace("/dashboard");
    }, 650);
    setLoading(false);
  };

  const handleGoogle = async () => {
    setLoading(true);
    const { error: googleError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/dashboard`,
      },
    });

    if (googleError) {
      setError(googleError.message);
      showToast(googleError.message, "error");
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: C.bg,
        fontFamily: font,
        position: "relative",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Background */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(155deg, ${C.bgLight} 0%, ${C.bg} 60%, #edd9c0 100%)`,
          }}
        />
        <div
          style={{ position: "absolute", top: -50, right: -50, opacity: 0.07 }}
        >
          <AtomDecor />
        </div>
        <div
          style={{
            position: "absolute",
            bottom: -40,
            left: -40,
            opacity: 0.05,
          }}
        >
          <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
            <ellipse
              cx="100"
              cy="100"
              rx="82"
              ry="36"
              stroke={C.olive}
              strokeWidth="2"
              transform="rotate(30 100 100)"
            />
            <ellipse
              cx="100"
              cy="100"
              rx="82"
              ry="36"
              stroke={C.olive}
              strokeWidth="2"
              transform="rotate(90 100 100)"
            />
            <circle cx="100" cy="100" r="14" fill={C.olive} />
          </svg>
        </div>
      </div>

      <FloatingToast
        show={toast.show}
        message={toast.message}
        tone={toast.tone}
      />

      {/* Top bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "18px 28px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <ClayBtn variant="ghost" size="sm" onClick={() => router.push("/")}>
          <ArrowLeft style={{ width: 14, height: 14 }} /> Trang chủ
        </ClayBtn>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: 4,
              background: C.terra,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: 14,
              color: "#fff",
              fontFamily: font,
            }}
          >
            M
          </div>
          <span
            style={{
              fontWeight: 800,
              fontSize: 17,
              color: C.ink,
              fontFamily: font,
            }}
          >
            miro
          </span>
        </div>
        <div style={{ width: 100 }} />
      </div>

      {/* Card */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "16px 24px 40px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div style={{ width: "100%", maxWidth: 440 }}>
          {/* Decorative bar */}
          <div
            style={{
              display: "flex",
              gap: 4,
              marginBottom: 20,
              justifyContent: "center",
            }}
          >
            {[C.terra, C.mustard, C.olive, C.steel].map((c) => (
              <div
                key={c}
                style={{ width: 28, height: 4, borderRadius: 2, background: c }}
              />
            ))}
          </div>

          <ClayCard padding="38px 34px" radius={6}>
            <div style={{ textAlign: "center", marginBottom: 28 }}>
              {/* MCM icon */}
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 4,
                  background: C.mustardLight,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 14px",
                  border: `1px solid rgba(44,36,22,0.10)`,
                }}
              >
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <circle cx="14" cy="14" r="6" fill={C.terra} />
                  {Array.from({ length: 8 }).map((_, i) => (
                    <line
                      key={i}
                      x1={14 + Math.cos((i * Math.PI) / 4) * 8}
                      y1={14 + Math.sin((i * Math.PI) / 4) * 8}
                      x2={14 + Math.cos((i * Math.PI) / 4) * 13}
                      y2={14 + Math.sin((i * Math.PI) / 4) * 13}
                      stroke={C.terra}
                      strokeWidth="1.8"
                    />
                  ))}
                </svg>
              </div>
              <h1
                style={{
                  fontWeight: 800,
                  fontSize: 24,
                  color: C.ink,
                  letterSpacing: -0.4,
                  marginBottom: 6,
                  fontFamily: font,
                }}
              >
                Chào mừng trở lại
              </h1>
              <p
                style={{
                  fontWeight: 400,
                  fontSize: 14,
                  color: C.muted,
                  fontFamily: font,
                  letterSpacing: 0.2,
                }}
              >
                Đăng nhập để tiếp tục với workspace của bạn
              </p>
            </div>

            {/* Google button */}
            <button
              onClick={handleGoogle}
              disabled={loading}
              onMouseEnter={() => setGoogleHov(true)}
              onMouseLeave={() => setGoogleHov(false)}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 11,
                padding: "12px 18px",
                background: googleHov ? C.bgLight : C.white,
                border: `1.5px solid rgba(44,36,22,0.16)`,
                borderRadius: 4,
                cursor: "pointer",
                fontFamily: font,
                fontWeight: 600,
                fontSize: 13,
                color: C.inkMid,
                letterSpacing: 0.3,
                boxShadow: googleHov ? shadows.cardHover : shadows.card,
                transform: googleHov ? "translateY(-1px)" : "none",
                transition: "all 0.16s ease",
                marginBottom: 20,
                opacity: loading ? 0.6 : 1,
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Đăng nhập với Google
            </button>

            {/* Divider */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 20,
              }}
            >
              <div
                style={{
                  flex: 1,
                  height: 1,
                  background: "rgba(44,36,22,0.10)",
                }}
              />
              <span
                style={{
                  fontWeight: 600,
                  fontSize: 11,
                  color: C.muted,
                  letterSpacing: 0.6,
                  textTransform: "uppercase",
                }}
              >
                hoặc dùng email
              </span>
              <div
                style={{
                  flex: 1,
                  height: 1,
                  background: "rgba(44,36,22,0.10)",
                }}
              />
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: 16 }}
            >
              {error && (
                <div
                  style={{
                    background: "#fdf0ef",
                    borderRadius: 4,
                    padding: "10px 14px",
                    fontWeight: 600,
                    fontSize: 13,
                    color: C.coral,
                    border: `1px solid rgba(229,122,119,0.25)`,
                  }}
                >
                  ⚠ {error}
                </div>
              )}

              <ClayInput
                id="email"
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ten@ctyban.com"
              />

              <ClayInput
                id="password"
                label="Mật khẩu"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                rightElement={
                  <button
                    type="button"
                    onClick={() => setShowPw(!showPassword)}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: 4,
                      color: C.muted,
                      display: "flex",
                    }}
                  >
                    {showPassword ? (
                      <EyeOff style={{ width: 15, height: 15 }} />
                    ) : (
                      <Eye style={{ width: 15, height: 15 }} />
                    )}
                  </button>
                }
              />

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  marginTop: -6,
                }}
              >
                <a
                  href="#"
                  style={{
                    fontWeight: 600,
                    fontSize: 12,
                    color: C.terra,
                    textDecoration: "none",
                    letterSpacing: 0.2,
                  }}
                >
                  Quên mật khẩu?
                </a>
              </div>

              <ClayBtn
                type="submit"
                variant="primary"
                size="md"
                fullWidth
                disabled={loading}
              >
                {loading ? (
                  <span
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <svg
                      className="animate-spin"
                      width="15"
                      height="15"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="rgba(255,255,255,0.4)"
                        strokeWidth="4"
                      />
                      <path fill="white" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    Đang đăng nhập...
                  </span>
                ) : (
                  "Đăng nhập"
                )}
              </ClayBtn>
            </form>

            <p
              style={{
                textAlign: "center",
                fontWeight: 500,
                fontSize: 13,
                color: C.muted,
                marginTop: 20,
                fontFamily: font,
              }}
            >
              Chưa có tài khoản?{" "}
              <button
                onClick={() => router.push("/register")}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: font,
                  fontWeight: 700,
                  fontSize: 13,
                  color: C.terra,
                  textDecoration: "underline",
                  textUnderlineOffset: 3,
                }}
              >
                Đăng ký miễn phí
              </button>
            </p>
          </ClayCard>

          <p
            style={{
              textAlign: "center",
              fontWeight: 400,
              fontSize: 11,
              color: C.muted,
              marginTop: 16,
              lineHeight: 1.6,
              letterSpacing: 0.2,
            }}
          >
            Bằng cách đăng nhập, bạn đồng ý với{" "}
            <a href="#" style={{ color: C.terra }}>
              Điều khoản dịch vụ
            </a>{" "}
            và{" "}
            <a href="#" style={{ color: C.terra }}>
              Chính sách bảo mật
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
