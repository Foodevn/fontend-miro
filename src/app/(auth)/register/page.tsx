"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, ArrowLeft, Check } from "lucide-react";
import {
  ClayBtn,
  ClayCard,
  ClayInput,
  shadows,
} from "@/components/clay/ClayElements";
import { FloatingToast } from "@/components/clay/FloatingToast";
import { C } from "@/components/clay/color";
import { createClient } from "@/utils/supabase/client";

const supabase = createClient();

const font = "var(--font-mcm)";

const perks = [
  { text: "Canvas vô hạn, miễn phí mãi mãi", color: C.mustardLight },
  { text: "Tối đa 3 boards với gói Free", color: "#e8f0ec" },
  { text: "Cộng tác thời gian thực", color: C.steelLight },
  { text: "100+ mẫu sẵn có", color: C.coralLight },
];

export default function Register() {
  const router = useRouter();
  const registerTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [googleHov, setGoogleHov] = useState(false);

  const [toast, setToast] = useState<{
    show: boolean;
    message: string;
    tone: "success" | "error" | "info";
  }>({
    show: false,
    message: "",
    tone: "success",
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

    return () => {
      isMounted = false;
      if (registerTimer.current) {
        clearTimeout(registerTimer.current);
      }
    };
  }, [router]);

  const showToast = (
    message: string,
    tone: "success" | "error" | "info" = "success",
  ) => {
    setToast({ show: true, message, tone });
    if (registerTimer.current) {
      clearTimeout(registerTimer.current);
    }
    registerTimer.current = setTimeout(() => {
      setToast((current) => ({ ...current, show: false }));
    }, 2400);
  };

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.password) {
      setError("Vui lòng điền đầy đủ các trường bắt buộc.");
      showToast("Vui lòng điền đầy đủ các trường bắt buộc.", "error");
      return;
    }
    if (form.password.length < 6) {
      setError("Mật khẩu phải có ít nhất 6 ký tự.");
      showToast("Mật khẩu phải có ít nhất 6 ký tự.", "error");
      return;
    }
    setLoading(true);

    const { data, error: signUpError } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: {
          full_name: form.name,
        },
        emailRedirectTo: `${window.location.origin}/login`,
      },
    });

    if (signUpError) {
      setError(signUpError.message);
      showToast(signUpError.message, "error");
      setLoading(false);
      return;
    }

    if (data.session) {
      showToast("Đăng ký thành công.", "success");
      registerTimer.current = setTimeout(() => {
        router.replace("/dashboard");
      }, 650);
    } else {
      const confirmMessage =
        "Đã tạo tài khoản. Hãy kiểm tra email để xác minh trước khi đăng nhập.";
      setError(confirmMessage);
      showToast(confirmMessage, "info");
      registerTimer.current = setTimeout(() => {
        router.replace("/login");
      }, 1800);
    }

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

  const pwStrength = (() => {
    const p = form.password;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 6) s++;
    if (p.length >= 10) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  })();

  const strengthMeta = [
    null,
    { label: "Yếu", color: C.coral },
    { label: "Trung bình", color: C.mustard },
    { label: "Khá", color: C.teak },
    { label: "Mạnh", color: C.olive },
    { label: "Rất mạnh", color: "#2d7a4a" },
  ];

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
        {/* Starburst decoration */}
        <svg
          style={{ position: "absolute", top: -60, right: -60, opacity: 0.06 }}
          width="300"
          height="300"
          viewBox="0 0 300 300"
          fill="none"
        >
          <g transform="translate(150,150)">
            {Array.from({ length: 16 }).map((_, i) => (
              <line
                key={i}
                x1="0"
                y1="0"
                x2={Math.cos((i * Math.PI) / 8) * 130}
                y2={Math.sin((i * Math.PI) / 8) * 130}
                stroke={C.terra}
                strokeWidth={i % 2 === 0 ? 2 : 1}
              />
            ))}
            <circle cx="0" cy="0" r="12" fill={C.terra} />
            <circle
              cx="0"
              cy="0"
              r="55"
              fill="none"
              stroke={C.terra}
              strokeWidth="1.5"
            />
            <circle
              cx="0"
              cy="0"
              r="110"
              fill="none"
              stroke={C.terra}
              strokeWidth="0.8"
            />
          </g>
        </svg>
        {/* Dots */}
        <svg
          style={{ position: "absolute", bottom: 60, left: 40, opacity: 0.07 }}
          width="140"
          height="140"
          viewBox="0 0 140 140"
        >
          {Array.from({ length: 4 }).map((_, r) =>
            Array.from({ length: 4 }).map((_, c) => (
              <circle
                key={`${r}-${c}`}
                cx={18 + c * 35}
                cy={18 + r * 35}
                r={r % 2 === c % 2 ? 3 : 2}
                fill={C.walnut}
              />
            )),
          )}
        </svg>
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

      {/* Content */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "8px 24px 40px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 900,
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: 28,
            alignItems: "center",
          }}
          className="reg-grid"
        >
          {/* Left perks */}
          <div className="reg-perks">
            {/* Color stripe */}
            <div style={{ display: "flex", gap: 3, marginBottom: 24 }}>
              {[C.terra, C.mustard, C.olive, C.steel, C.coral].map((c) => (
                <div
                  key={c}
                  style={{ flex: 1, height: 5, borderRadius: 2, background: c }}
                />
              ))}
            </div>

            <h2
              style={{
                fontWeight: 800,
                fontSize: "clamp(26px, 3vw, 34px)",
                color: C.ink,
                letterSpacing: -0.4,
                marginBottom: 12,
                lineHeight: 1.2,
                fontFamily: font,
              }}
            >
              Bắt đầu miễn phí,
              <br />
              <span style={{ color: C.terra }}>không giới hạn sáng tạo</span>
            </h2>
            <p
              style={{
                fontWeight: 400,
                fontSize: 14,
                color: C.inkLight,
                marginBottom: 26,
                lineHeight: 1.7,
                fontFamily: font,
                letterSpacing: 0.2,
              }}
            >
              Hơn 70 triệu người dùng trên toàn thế giới đang dùng Miro để cộng
              tác hiệu quả hơn.
            </p>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 10,
                marginBottom: 28,
              }}
            >
              {perks.map((perk) => (
                <div
                  key={perk.text}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "12px 16px",
                    borderRadius: 4,
                    background: perk.color,
                    border: `1px solid rgba(44,36,22,0.09)`,
                    boxShadow: shadows.card,
                  }}
                >
                  <div
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: 2,
                      background: C.white,
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: `1px solid rgba(44,36,22,0.10)`,
                    }}
                  >
                    <Check style={{ width: 13, height: 13, color: C.olive }} />
                  </div>
                  <span
                    style={{
                      fontWeight: 600,
                      fontSize: 13,
                      color: C.inkMid,
                      fontFamily: font,
                    }}
                  >
                    {perk.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Avatar cluster */}
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              {[C.terra, C.olive, C.steel, C.mustard, C.coral].map((c, i) => (
                <div
                  key={i}
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: c,
                    border: `2px solid ${C.bg}`,
                    marginLeft: i > 0 ? -8 : 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13,
                    fontFamily: font,
                    fontWeight: 700,
                    color: "#fff",
                  }}
                >
                  {["H", "A", "B", "C", "D"][i]}
                </div>
              ))}
              <span
                style={{
                  fontWeight: 600,
                  fontSize: 12,
                  color: C.muted,
                  marginLeft: 8,
                  fontFamily: font,
                  letterSpacing: 0.2,
                }}
              >
                +70M người dùng
              </span>
            </div>
          </div>

          {/* Right: form */}
          <div>
            {/* Color bar */}
            <div
              style={{
                display: "flex",
                gap: 3,
                marginBottom: 16,
                justifyContent: "center",
              }}
            >
              {[C.terra, C.mustard, C.olive, C.steel].map((c) => (
                <div
                  key={c}
                  style={{
                    width: 26,
                    height: 4,
                    borderRadius: 2,
                    background: c,
                  }}
                />
              ))}
            </div>

            <ClayCard padding="34px 30px" radius={6}>
              <div style={{ textAlign: "center", marginBottom: 24 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 4,
                    background: C.mustardLight,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 12px",
                    border: `1px solid rgba(44,36,22,0.10)`,
                  }}
                >
                  <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                    <rect
                      x="4"
                      y="4"
                      width="7"
                      height="7"
                      rx="1"
                      fill={C.terra}
                    />
                    <rect
                      x="15"
                      y="4"
                      width="7"
                      height="7"
                      rx="1"
                      fill={C.mustard}
                    />
                    <rect
                      x="4"
                      y="15"
                      width="7"
                      height="7"
                      rx="1"
                      fill={C.olive}
                    />
                    <rect
                      x="15"
                      y="15"
                      width="7"
                      height="7"
                      rx="1"
                      fill={C.steel}
                    />
                  </svg>
                </div>
                <h1
                  style={{
                    fontWeight: 800,
                    fontSize: 22,
                    color: C.ink,
                    letterSpacing: -0.4,
                    marginBottom: 5,
                    fontFamily: font,
                  }}
                >
                  Tạo tài khoản
                </h1>
                <p
                  style={{
                    fontWeight: 400,
                    fontSize: 13,
                    color: C.muted,
                    fontFamily: font,
                    letterSpacing: 0.2,
                  }}
                >
                  Tham gia Miro hoàn toàn miễn phí
                </p>
              </div>

              {/* Google */}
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
                  padding: "11px 18px",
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
                  transition: "all 0.15s ease",
                  marginBottom: 17,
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
                Đăng ký với Google
              </button>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: 17,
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
                  hoặc điền form
                </span>
                <div
                  style={{
                    flex: 1,
                    height: 1,
                    background: "rgba(44,36,22,0.10)",
                  }}
                />
              </div>

              <form
                onSubmit={handleSubmit}
                style={{ display: "flex", flexDirection: "column", gap: 13 }}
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
                  id="name"
                  label="Họ và tên"
                  type="text"
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Nguyễn Văn A"
                />
                <ClayInput
                  id="email"
                  label="Email"
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                  placeholder="ten@ctyban.com"
                />
                <ClayInput
                  id="password"
                  label="Mật khẩu"
                  type={showPw ? "text" : "password"}
                  value={form.password}
                  onChange={update("password")}
                  placeholder="Tối thiểu 6 ký tự"
                  rightElement={
                    <button
                      type="button"
                      onClick={() => setShowPw(!showPw)}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: 4,
                        color: C.muted,
                        display: "flex",
                      }}
                    >
                      {showPw ? (
                        <EyeOff style={{ width: 15, height: 15 }} />
                      ) : (
                        <Eye style={{ width: 15, height: 15 }} />
                      )}
                    </button>
                  }
                />

                {/* Strength meter */}
                {form.password && (
                  <div>
                    <div style={{ display: "flex", gap: 3, marginBottom: 4 }}>
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div
                          key={i}
                          style={{
                            flex: 1,
                            height: 4,
                            borderRadius: 2,
                            background:
                              i <= pwStrength
                                ? (strengthMeta[pwStrength]?.color ?? C.muted)
                                : "rgba(44,36,22,0.10)",
                            transition: "background 0.25s ease",
                          }}
                        />
                      ))}
                    </div>
                    <p
                      style={{
                        fontWeight: 600,
                        fontSize: 11,
                        color: C.muted,
                        fontFamily: font,
                        letterSpacing: 0.3,
                      }}
                    >
                      Độ mạnh:{" "}
                      <span style={{ color: strengthMeta[pwStrength]?.color }}>
                        {strengthMeta[pwStrength]?.label}
                      </span>
                    </p>
                  </div>
                )}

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
                      Đang tạo tài khoản...
                    </span>
                  ) : (
                    "Tạo tài khoản miễn phí"
                  )}
                </ClayBtn>
              </form>

              <p
                style={{
                  textAlign: "center",
                  fontWeight: 500,
                  fontSize: 13,
                  color: C.muted,
                  marginTop: 18,
                  fontFamily: font,
                }}
              >
                Đã có tài khoản?{" "}
                <button
                  onClick={() => router.push("/login")}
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
                  Đăng nhập ngay
                </button>
              </p>
            </ClayCard>

            <p
              style={{
                textAlign: "center",
                fontWeight: 400,
                fontSize: 11,
                color: C.muted,
                marginTop: 14,
                lineHeight: 1.6,
              }}
            >
              Bằng cách đăng ký, bạn đồng ý với{" "}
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

      <style>{`
        @media (min-width: 768px) {
          .reg-grid { grid-template-columns: 1fr 1fr !important; }
          .reg-perks { display: block !important; }
        }
        @media (max-width: 767px) {
          .reg-perks { display: none !important; }
        }
      `}</style>
    </div>
  );
}
