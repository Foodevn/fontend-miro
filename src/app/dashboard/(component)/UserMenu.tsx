import { C } from "@/components/clay/color";
import { useRouter } from "next/navigation";
import { useState } from "react";

const font = "var(--font-mcm)";
const menuItems: Array<{ label: string; href?: string }> = [
  {
    label: "👤 Hồ sơ cá nhân",
    href: "/profile",
  },
  {
    label: "⚙️ Cài đặt",
  },
  {
    label: "⚡ Nâng cấp Pro",
  },
];

export default function UserMenu({
  onLogout,
  userName,
  userEmail,
}: {
  onLogout: () => void;
  userName: string;
  userEmail: string;
}) {
  const router = useRouter();
  const [avatarMenu, setAvatarMenu] = useState(false);
  const avatarInitial = (userName.trim().charAt(0) || "?").toUpperCase();
  return (
    <div style={{ position: "relative" }}>
      <div
        onClick={() => setAvatarMenu(!avatarMenu)}
        style={{
          width: 32,
          height: 32,
          borderRadius: "50%",
          background: `linear-gradient(135deg, ${C.terra}, ${C.mustard})`,
          cursor: "pointer",
          flexShrink: 0,
          border: `2px solid ${avatarMenu ? C.terra : "transparent"}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: font,
          fontWeight: 700,
          fontSize: 13,
          color: "#fff",
          transition: `border-color 0.15s ease`,
        }}
      >
        {avatarInitial}
      </div>

      {avatarMenu && (
        <>
          <div
            style={{ position: "fixed", inset: 0, zIndex: 90 }}
            onClick={() => setAvatarMenu(false)}
          />
          <div
            style={{
              position: "absolute",
              top: "calc(100% + 8px)",
              right: 0,
              background: C.white,
              borderRadius: 6,
              padding: 8,
              border: `1px solid rgba(44,36,22,0.10)`,
              boxShadow:
                "0 12px 40px rgba(44,36,22,0.16), 0 4px 12px rgba(44,36,22,0.08)",
              zIndex: 100,
              minWidth: 200,
            }}
          >
            <div
              style={{
                padding: "8px 10px 10px",
                borderBottom: `1px solid rgba(44,36,22,0.08)`,
                marginBottom: 4,
              }}
            >
              <div
                style={{
                  fontFamily: font,
                  fontWeight: 700,
                  fontSize: 13,
                  color: C.ink,
                }}
              >
                {userName}
              </div>
              <div
                style={{
                  fontFamily: font,
                  fontWeight: 400,
                  fontSize: 11,
                  color: C.muted,
                  marginTop: 2,
                }}
              >
                {userEmail}
              </div>
            </div>
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() => {
                  if (item.href) {
                    router.push(item.href);
                  }
                  setAvatarMenu(false);
                }}
                style={{
                  width: "100%",
                  display: "block",
                  textAlign: "left",
                  padding: "8px 10px",
                  border: "none",
                  background: "transparent",
                  borderRadius: 3,
                  cursor: "pointer",
                  fontFamily: font,
                  fontWeight: 500,
                  fontSize: 13,
                  color: C.inkMid,
                  transition: "all 0.12s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = C.bgLight;
                  (e.currentTarget as HTMLElement).style.color = C.terra;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    "transparent";
                  (e.currentTarget as HTMLElement).style.color = C.inkMid;
                }}
              >
                {item.label}
              </button>
            ))}
            <div
              style={{
                borderTop: `1px solid rgba(44,36,22,0.08)`,
                marginTop: 4,
                paddingTop: 4,
              }}
            >
              <button
                onClick={onLogout}
                style={{
                  width: "100%",
                  display: "block",
                  textAlign: "left",
                  padding: "8px 10px",
                  border: "none",
                  background: "transparent",
                  borderRadius: 3,
                  cursor: "pointer",
                  fontFamily: font,
                  fontWeight: 500,
                  fontSize: 13,
                  color: C.coral,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "#fdf0ef";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    "transparent";
                }}
              >
                🚪 Đăng xuất
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
