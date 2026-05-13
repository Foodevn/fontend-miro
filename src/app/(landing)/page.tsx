import Link from "next/link";
import {
  ArrowRight,
  Users,
  Zap,
  Shield,
  Globe,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { ClayBtn, ClayCard, shadows } from "@/components/clay/ClayElements";
import { C } from "@/components/clay/color";

/* --- Data --------------------------------------------------------------- */
const features = [
  {
    icon: <Users />,
    title: "Cộng tác thời gian thực",
    desc: "Làm việc cùng nhóm bất kể khoảng cách. Mọi thay đổi hiện lên ngay lập tức.",
    color: C.mustardLight,
    accent: C.mustard,
  },
  {
    icon: <Zap />,
    title: "Tốc độ vượt trội",
    desc: "Canvas vô hạn, phản hồi mượt mà dù bảng có hàng nghìn phần tử.",
    color: "#e8f0ec",
    accent: C.olive,
  },
  {
    icon: <Shield />,
    title: "Bảo mật doanh nghiệp",
    desc: "Mã hóa đầu cuối và tuân thủ các tiêu chuẩn bảo mật quốc tế.",
    color: C.steelLight,
    accent: C.steel,
  },
  {
    icon: <Globe />,
    title: "100+ tích hợp",
    desc: "Kết nối với Slack, Jira, Figma, Google Drive và hàng trăm công cụ khác.",
    color: C.coralLight,
    accent: C.coral,
  },
];

const stats = [
  { value: "70M+", label: "Người dùng", color: C.mustardLight },
  { value: "200K+", label: "Tổ chức", color: "#e8f0ec" },
  { value: "130+", label: "Quốc gia", color: C.steelLight },
  { value: "4.8★", label: "Đánh giá", color: C.coralLight },
];

const useCases = [
  { title: "Động não", icon: "💡", desc: "Tạo và sắp xếp ý tưởng trực quan" },
  {
    title: "Lập kế hoạch Sprint",
    icon: "🚀",
    desc: "Lên kế hoạch sprint nhanh và hiệu quả",
  },
  { title: "Nghiên cứu UX", icon: "🔍", desc: "Phân tích hành vi người dùng" },
  { title: "Hội thảo", icon: "🎯", desc: "Tổ chức workshop từ xa hấp dẫn" },
  { title: "Lộ trình", icon: "🗺️", desc: "Xây dựng lộ trình sản phẩm rõ ràng" },
  { title: "Sơ đồ", icon: "📊", desc: "Vẽ sơ đồ luồng và kiến trúc hệ thống" },
];

const font = "var(--font-mcm)";
const smooth = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";

/* --- Starburst decoration ----------------------------------------------- */
function Starburst({
  size = 260,
  color = C.terra,
  opacity = 0.08,
}: {
  size?: number;
  color?: string;
  opacity?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 260 260"
      fill="none"
      style={{ opacity }}
    >
      <g transform="translate(130,130)">
        {Array.from({ length: 18 }).map((_, i) => (
          <line
            key={i}
            x1="0"
            y1="0"
            x2={Math.cos((i * Math.PI) / 9) * 120}
            y2={Math.sin((i * Math.PI) / 9) * 120}
            stroke={color}
            strokeWidth={i % 3 === 0 ? 2 : 1}
          />
        ))}
        <circle cx="0" cy="0" r="12" fill={color} />
        <circle
          cx="0"
          cy="0"
          r="50"
          fill="none"
          stroke={color}
          strokeWidth="1.5"
        />
        <circle
          cx="0"
          cy="0"
          r="100"
          fill="none"
          stroke={color}
          strokeWidth="0.8"
        />
      </g>
    </svg>
  );
}

/* --- LandingPage -------------------------------------------------------- */
export default function LandingPage() {
  return (
    <div
      style={{
        userSelect: "none",
        minHeight: "100vh",
        background: C.bg,
        fontFamily: font,
        position: "relative",
      }}
    >
      {/* Subtle background pattern */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(155deg, ${C.bgLight} 0%, ${C.bg} 50%, #edd9c0 100%)`,
          }}
        />
        {/* Top-right starburst */}
        <div style={{ position: "absolute", top: -60, right: -60 }}>
          <Starburst size={320} color={C.terra} opacity={0.06} />
        </div>
        {/* Bottom-left atomic */}
        <svg
          style={{
            position: "absolute",
            bottom: -80,
            left: -60,
            opacity: 0.04,
          }}
          width="360"
          height="360"
          viewBox="0 0 360 360"
          fill="none"
        >
          <ellipse
            cx="180"
            cy="180"
            rx="150"
            ry="66"
            stroke={C.olive}
            strokeWidth="2"
            transform="rotate(25 180 180)"
          />
          <ellipse
            cx="180"
            cy="180"
            rx="150"
            ry="66"
            stroke={C.olive}
            strokeWidth="2"
            transform="rotate(85 180 180)"
          />
          <ellipse
            cx="180"
            cy="180"
            rx="150"
            ry="66"
            stroke={C.olive}
            strokeWidth="2"
            transform="rotate(145 180 180)"
          />
          <circle cx="180" cy="180" r="18" fill={C.olive} />
        </svg>
        {/* Dot grid */}
        <svg
          style={{ position: "absolute", top: "30%", left: 40, opacity: 0.06 }}
          width="160"
          height="160"
          viewBox="0 0 160 160"
        >
          {Array.from({ length: 4 }).map((_, r) =>
            Array.from({ length: 4 }).map((_, c) => (
              <circle
                key={`${r}-${c}`}
                cx={20 + c * 40}
                cy={20 + r * 40}
                r={r % 2 === c % 2 ? 3.5 : 2}
                fill={C.walnut}
              />
            )),
          )}
        </svg>
      </div>

      {/* -- Navbar -- */}
      <div
        style={{
          position: "fixed",
          top: 0,
          insetInline: 0,
          zIndex: 100,
          padding: "12px 20px",
        }}
      >
        <input
          id="mobile-nav-toggle"
          type="checkbox"
          className="mobile-nav-toggle"
        />
        <div
          className="nav-bar"
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            background: "rgba(253,248,243,0.94)",
            backdropFilter: "blur(18px)",
            borderRadius: 6,
            boxShadow: shadows.nav,
            padding: "10px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            border: `1px solid rgba(44,36,22,0.08)`,
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 4,
                background: C.terra,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: font,
                fontWeight: 800,
                fontSize: 16,
                color: "#fff",
              }}
            >
              M
            </div>
            <span
              style={{
                fontSize: 18,
                fontWeight: 800,
                color: C.ink,
                letterSpacing: -0.3,
              }}
            >
              miro
            </span>
          </div>

          {/* Desktop links */}
          <nav style={{ display: "none", gap: 4 }} className="md-nav">
            {["Tính năng", "Trường hợp dùng", "Mẫu", "Bảng giá"].map((item) => (
              <button
                key={item}
                style={{
                  padding: "6px 13px",
                  borderRadius: 3,
                  border: "none",
                  background: "transparent",
                  color: C.inkMid,
                  fontFamily: font,
                  fontWeight: 600,
                  fontSize: 13,
                  letterSpacing: 0.3,
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                }}
                className="nav-link"
              >
                {item}
              </button>
            ))}
          </nav>

          {/* CTAs */}
          <div
            style={{ display: "flex", gap: 8, alignItems: "center" }}
            className="md-nav"
          >
            <ClayBtn variant="ghost" size="sm" href="/login">
              Đăng nhập
            </ClayBtn>
            <ClayBtn variant="primary" size="sm" href="/register">
              Bắt đầu miễn phí
            </ClayBtn>
          </div>

          {/* Mobile toggle */}
          <label
            htmlFor="mobile-nav-toggle"
            aria-label="Toggle mobile menu"
            style={{
              display: "none",
              border: "none",
              background: "transparent",
              cursor: "pointer",
              padding: 6,
            }}
            className="mobile-toggle"
          >
            <span className="icon-open">
              <Menu style={{ width: 20, height: 20, color: C.terra }} />
            </span>
            <span className="icon-close">
              <X style={{ width: 20, height: 20, color: C.terra }} />
            </span>
          </label>
        </div>

        <div
          className="mobile-menu"
          style={{
            maxWidth: 1100,
            margin: "8px auto 0",
            background: "rgba(253,248,243,0.97)",
            borderRadius: 6,
            padding: 14,
            boxShadow: shadows.card,
            border: `1px solid rgba(44,36,22,0.08)`,
          }}
        >
          {["Tính năng", "Trường hợp dùng", "Mẫu", "Bảng giá"].map((item) => (
            <button
              key={item}
              style={{
                display: "block",
                width: "100%",
                textAlign: "left",
                padding: "9px 12px",
                borderRadius: 3,
                border: "none",
                background: "transparent",
                fontFamily: font,
                fontWeight: 600,
                fontSize: 13,
                color: C.inkMid,
                cursor: "pointer",
              }}
            >
              {item}
            </button>
          ))}
          <div
            style={{
              borderTop: `1px solid rgba(44,36,22,0.08)`,
              margin: "8px 0",
              paddingTop: 8,
              display: "flex",
              flexDirection: "column",
              gap: 7,
            }}
          >
            <ClayBtn variant="ghost" fullWidth href="/login">
              Đăng nhập
            </ClayBtn>
            <ClayBtn variant="primary" fullWidth href="/register">
              Bắt đầu miễn phí
            </ClayBtn>
          </div>
        </div>
      </div>

      {/* -- Hero -- */}
      <section
        style={{
          paddingTop: 120,
          paddingBottom: 80,
          padding: "120px 24px 80px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          {/* Badge */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: 24,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: C.white,
                borderRadius: 2,
                padding: "6px 16px",
                border: `1px solid rgba(44,36,22,0.12)`,
                boxShadow: shadows.badge,
                fontFamily: font,
                fontSize: 12,
                fontWeight: 700,
                color: C.terra,
                letterSpacing: 0.6,
                textTransform: "uppercase",
              }}
            >
              ✦ Mới: AI Playground — Trợ lý thiết kế thông minh
              <ChevronRight style={{ width: 12, height: 12 }} />
            </div>
          </div>

          {/* H1 */}
          <h1
            style={{
              fontFamily: font,
              fontWeight: 800,
              fontSize: "clamp(38px, 6.5vw, 72px)",
              lineHeight: 1.1,
              letterSpacing: -1.2,
              marginBottom: 22,
              color: C.ink,
            }}
          >
            Không gian làm việc
            <br />
            <span style={{ color: C.terra }}>trực quan cho nhóm</span>
          </h1>

          <p
            style={{
              fontFamily: font,
              fontSize: 17,
              fontWeight: 400,
              color: C.inkLight,
              maxWidth: 500,
              margin: "0 auto 36px",
              lineHeight: 1.7,
              letterSpacing: 0.2,
            }}
          >
            Brainstorm, lên kế hoạch và cộng tác trên một canvas vô hạn. Miro
            giúp nhóm xây dựng sản phẩm tốt hơn, nhanh hơn.
          </p>

          <div
            style={{
              display: "flex",
              gap: 12,
              justifyContent: "center",
              flexWrap: "wrap",
              marginBottom: 14,
            }}
          >
            <ClayBtn variant="primary" size="lg" href="/register">
              Bắt đầu ngay — Miễn phí{" "}
              <ArrowRight style={{ width: 16, height: 16 }} />
            </ClayBtn>
            <ClayBtn variant="white" size="lg" href="/login">
              Đăng nhập
            </ClayBtn>
          </div>
          <p
            style={{
              fontFamily: font,
              fontSize: 12,
              fontWeight: 500,
              color: C.muted,
              letterSpacing: 0.4,
            }}
          >
            Miễn phí mãi mãi · Không cần thẻ tín dụng
          </p>
        </div>

        {/* Hero image */}
        <div style={{ maxWidth: 960, margin: "52px auto 0" }}>
          <ClayCard padding="10px" radius={8}>
            <div
              style={{
                borderRadius: 4,
                overflow: "hidden",
                border: `1px solid rgba(44,36,22,0.06)`,
              }}
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1603975711481-18b7aaca4caa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwZGVzaWduJTIwYnJhaW5zdG9ybSUyMHN0aWNreSUyMG5vdGVzfGVufDF8fHx8MTc3ODU1NjM1Mnww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Miro workspace"
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>
          </ClayCard>
        </div>
      </section>

      {/* -- Stats -- */}
      <section
        style={{ padding: "0 24px 80px", position: "relative", zIndex: 1 }}
      >
        <div
          style={{
            maxWidth: 780,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: 14,
          }}
        >
          {stats.map((s) => (
            <div
              key={s.label}
              style={{
                background: s.color,
                borderRadius: 6,
                padding: "20px 16px",
                textAlign: "center",
                border: `1px solid rgba(44,36,22,0.09)`,
                boxShadow: shadows.card,
              }}
            >
              <div
                style={{
                  fontFamily: font,
                  fontWeight: 800,
                  fontSize: 30,
                  color: C.ink,
                  letterSpacing: -0.5,
                }}
              >
                {s.value}
              </div>
              <div
                style={{
                  fontFamily: font,
                  fontWeight: 600,
                  fontSize: 11,
                  color: C.inkLight,
                  marginTop: 4,
                  letterSpacing: 0.8,
                  textTransform: "uppercase",
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* -- Features -- */}
      <section
        style={{ padding: "0 24px 80px", position: "relative", zIndex: 1 }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p
              style={{
                fontFamily: font,
                fontWeight: 700,
                fontSize: 11,
                color: C.terra,
                letterSpacing: 1.8,
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              Tính năng
            </p>
            <h2
              style={{
                fontFamily: font,
                fontWeight: 800,
                fontSize: "clamp(26px, 3.5vw, 40px)",
                color: C.ink,
                letterSpacing: -0.4,
                marginBottom: 10,
              }}
            >
              Mọi thứ nhóm bạn cần
            </h2>
            <p
              style={{
                fontFamily: font,
                fontWeight: 400,
                fontSize: 15,
                color: C.inkLight,
                letterSpacing: 0.2,
              }}
            >
              Được xây dựng cho cách làm việc hiện đại với những tính năng mạnh
              mẽ nhất.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 18,
            }}
          >
            {features.map((f) => (
              <ClayCard
                key={f.title}
                hover
                padding="26px 22px"
                radius={6}
                color={f.color}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 4,
                    background: C.white,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 16,
                    color: f.accent,
                    border: `1px solid rgba(44,36,22,0.10)`,
                  }}
                >
                  {f.icon}
                </div>
                <div
                  style={{
                    fontFamily: font,
                    fontWeight: 700,
                    fontSize: 15,
                    color: C.ink,
                    marginBottom: 8,
                    letterSpacing: -0.1,
                  }}
                >
                  {f.title}
                </div>
                <div
                  style={{
                    fontFamily: font,
                    fontWeight: 400,
                    fontSize: 13,
                    color: C.inkLight,
                    lineHeight: 1.65,
                  }}
                >
                  {f.desc}
                </div>
              </ClayCard>
            ))}
          </div>
        </div>
      </section>

      {/* -- Use Cases -- */}
      <section
        style={{ padding: "0 24px 80px", position: "relative", zIndex: 1 }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <p
              style={{
                fontFamily: font,
                fontWeight: 700,
                fontSize: 11,
                color: C.olive,
                letterSpacing: 1.8,
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              Trường hợp sử dụng
            </p>
            <h2
              style={{
                fontFamily: font,
                fontWeight: 800,
                fontSize: "clamp(26px, 3.5vw, 40px)",
                color: C.ink,
                letterSpacing: -0.4,
              }}
            >
              Dành cho mọi nhóm
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 14,
            }}
          >
            {useCases.map((uc, i) => (
              <Link key={uc.title} href="/register" className="usecase-link">
                <ClayCard
                  hover
                  padding="18px 20px"
                  radius={6}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    background: i % 2 === 0 ? C.white : C.bgLight,
                  }}
                >
                  <div
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: 4,
                      background: [
                        C.mustardLight,
                        "#e8f0ec",
                        C.steelLight,
                        C.coralLight,
                        C.bgLight,
                        C.mustardLight,
                      ][i % 6],
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 22,
                      flexShrink: 0,
                      border: `1px solid rgba(44,36,22,0.08)`,
                    }}
                  >
                    {uc.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontFamily: font,
                        fontWeight: 700,
                        fontSize: 14,
                        color: C.ink,
                        marginBottom: 3,
                      }}
                    >
                      {uc.title}
                    </div>
                    <div
                      style={{
                        fontFamily: font,
                        fontWeight: 400,
                        fontSize: 12,
                        color: C.inkLight,
                      }}
                    >
                      {uc.desc}
                    </div>
                  </div>
                  <ChevronRight
                    style={{
                      width: 14,
                      height: 14,
                      color: C.muted,
                      flexShrink: 0,
                    }}
                  />
                </ClayCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* -- CTA Banner -- */}
      <section
        style={{ padding: "0 24px 80px", position: "relative", zIndex: 1 }}
      >
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <div
            style={{
              borderRadius: 8,
              background: C.ink,
              padding: "clamp(40px, 6vw, 68px) clamp(28px, 5vw, 68px)",
              textAlign: "center",
              boxShadow: "0 24px 60px rgba(44,36,22,0.30)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Starburst decoration */}
            <div
              style={{
                position: "absolute",
                top: -50,
                right: -50,
                opacity: 0.12,
              }}
            >
              <Starburst size={280} color={C.mustard} opacity={1} />
            </div>
            <div
              style={{
                position: "absolute",
                bottom: -60,
                left: -40,
                opacity: 0.08,
              }}
            >
              <Starburst size={240} color={C.terra} opacity={1} />
            </div>
            <p
              style={{
                fontFamily: font,
                fontWeight: 700,
                fontSize: 11,
                color: C.mustard,
                letterSpacing: 1.8,
                textTransform: "uppercase",
                marginBottom: 12,
                position: "relative",
              }}
            >
              Sẵn sàng chưa?
            </p>
            <h2
              style={{
                fontFamily: font,
                fontWeight: 800,
                color: C.white,
                fontSize: "clamp(24px, 3.5vw, 44px)",
                letterSpacing: -0.4,
                marginBottom: 12,
                position: "relative",
              }}
            >
              Bắt đầu hành trình sáng tạo
            </h2>
            <p
              style={{
                fontFamily: font,
                fontWeight: 400,
                color: "rgba(253,248,243,0.72)",
                fontSize: 15,
                marginBottom: 30,
                position: "relative",
                lineHeight: 1.65,
              }}
            >
              Hàng triệu nhóm đang cộng tác trên Miro. Tham gia ngay, hoàn toàn
              miễn phí.
            </p>
            <div
              style={{
                display: "flex",
                gap: 12,
                justifyContent: "center",
                flexWrap: "wrap",
                position: "relative",
              }}
            >
              <ClayBtn variant="white" size="lg" href="/register">
                Tạo tài khoản miễn phí
              </ClayBtn>
              <ClayBtn
                variant="ghost"
                size="lg"
                href="/login"
                style={
                  {
                    borderColor: "rgba(253,248,243,0.3)",
                    color: "rgba(253,248,243,0.85)",
                  } as React.CSSProperties
                }
              >
                Đăng nhập
              </ClayBtn>
            </div>
          </div>
        </div>
      </section>

      {/* -- Footer -- */}
      <footer
        style={{
          background: C.ink,
          padding: "52px 24px 30px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: 36,
              marginBottom: 44,
            }}
          >
            <div style={{ gridColumn: "span 2" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 14,
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 4,
                    background: C.terra,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: font,
                    fontWeight: 800,
                    color: "#fff",
                    fontSize: 15,
                  }}
                >
                  M
                </div>
                <span
                  style={{
                    fontFamily: font,
                    fontWeight: 800,
                    fontSize: 17,
                    color: C.white,
                  }}
                >
                  miro
                </span>
              </div>
              <p
                style={{
                  fontFamily: font,
                  fontWeight: 400,
                  fontSize: 13,
                  color: C.sidebarMuted,
                  lineHeight: 1.65,
                  maxWidth: 200,
                }}
              >
                Không gian làm việc trực quan cho đổi mới sáng tạo.
              </p>
            </div>
            {[
              {
                title: "Sản phẩm",
                links: ["Tính năng", "Mẫu", "Tích hợp", "Bảng giá"],
              },
              {
                title: "Công ty",
                links: ["Giới thiệu", "Tuyển dụng", "Blog", "Báo chí"],
              },
              {
                title: "Hỗ trợ",
                links: [
                  "Trung tâm trợ giúp",
                  "Cộng đồng",
                  "Hội thảo trực tuyến",
                  "Hướng dẫn",
                ],
              },
            ].map((col) => (
              <div key={col.title}>
                <div
                  style={{
                    fontFamily: font,
                    fontWeight: 700,
                    fontSize: 11,
                    color: C.sidebarText,
                    marginBottom: 14,
                    letterSpacing: 1.2,
                    textTransform: "uppercase",
                  }}
                >
                  {col.title}
                </div>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: 9,
                  }}
                >
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        style={{
                          fontFamily: font,
                          fontWeight: 400,
                          fontSize: 13,
                          color: C.sidebarMuted,
                          textDecoration: "none",
                          transition: "color 0.14s",
                        }}
                        // onMouseEnter={(e) =>
                        //   (e.currentTarget.style.color = C.mustard)
                        // }
                        // onMouseLeave={(e) =>
                        //   (e.currentTarget.style.color = C.sidebarMuted)
                        // }
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div
            style={{
              borderTop: `1px solid rgba(232,213,192,0.10)`,
              paddingTop: 24,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 10,
            }}
          >
            <p
              style={{
                fontFamily: font,
                fontWeight: 400,
                fontSize: 12,
                color: C.sidebarMuted,
              }}
            >
              © 2026 Miro. Bảo lưu mọi quyền.
            </p>
            <div style={{ display: "flex", gap: 18 }}>
              {["Bảo mật", "Điều khoản", "Cookie"].map((item) => (
                <a
                  key={item}
                  href="#"
                  style={{
                    fontFamily: font,
                    fontWeight: 400,
                    fontSize: 12,
                    color: C.sidebarMuted,
                    textDecoration: "none",
                  }}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        .nav-link:hover { background: ${C.bgLight}; color: ${C.terra}; }
        .usecase-link { display: block; text-decoration: none; color: inherit; }
        .usecase-link:focus-visible { outline: 2px solid ${C.terra}; outline-offset: 2px; }
        .mobile-nav-toggle { display: none; }
        .mobile-menu { display: none; }
        .mobile-toggle .icon-open,
        .mobile-toggle .icon-close { display: inline-flex; }
        .mobile-nav-toggle + .nav-bar .icon-close { display: none; }
        .mobile-nav-toggle:checked + .nav-bar .icon-open { display: none; }
        .mobile-nav-toggle:checked + .nav-bar .icon-close { display: inline-flex; }
        .mobile-nav-toggle:checked ~ .mobile-menu { display: block; }
        @media (min-width: 768px) { .md-nav { display: flex !important; } .mobile-toggle { display: none !important; } }
        @media (max-width: 767px) { .md-nav { display: none !important; } .mobile-toggle { display: flex !important; } }
        @media (min-width: 768px) { .mobile-menu { display: none !important; } }
      `}</style>
    </div>
  );
}
