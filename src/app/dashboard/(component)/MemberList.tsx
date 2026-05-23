import { ChevronDown, Crown, Eye, Shield, Users } from "lucide-react";
import { C } from "@/components/clay/color";
import { useEffect, useRef, useState } from "react";

const font = "var(--font-mcm)";
const smooth = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";

type Role = "admin" | "editor" | "viewer";

interface Member {
  id: string;
  name: string;
  email: string;
  role: Role;
  color: string;
  initial: string;
  isOwner?: boolean;
}

const existingMembers: Member[] = [
  {
    id: "1",
    name: "Hoàng Phúc",
    email: "hoangphuc@startup.io",
    role: "admin",
    color: C.terra,
    initial: "H",
    isOwner: true,
  },
  {
    id: "2",
    name: "Alice Nguyễn",
    email: "alice@startup.io",
    role: "editor",
    color: C.coral,
    initial: "A",
  },
  {
    id: "3",
    name: "Bob Trần",
    email: "bob@startup.io",
    role: "viewer",
    color: C.steel,
    initial: "B",
  },
  {
    id: "4",
    name: "Bob Trần",
    email: "bob@startup.io",
    role: "viewer",
    color: C.steel,
    initial: "B",
  },
  {
    id: "2",
    name: "Alice Nguyễn",
    email: "alice@startup.io",
    role: "editor",
    color: C.coral,
    initial: "A",
  },
  {
    id: "3",
    name: "Bob Trần",
    email: "bob@startup.io",
    role: "viewer",
    color: C.steel,
    initial: "B",
  },
  {
    id: "4",
    name: "Bob Trần",
    email: "bob@startup.io",
    role: "viewer",
    color: C.steel,
    initial: "B",
  },
];

const roleOptions = [
  {
    value: "admin" as Role,
    label: "Quản trị",
    icon: <Crown style={{ width: 11, height: 11 }} />,
    desc: "Toàn quyền",
    color: C.mustard,
    textColor: C.inkMid,
  },
  {
    value: "editor" as Role,
    label: "Biên tập",
    icon: <Shield style={{ width: 11, height: 11 }} />,
    desc: "Chỉnh sửa",
    color: C.oliveLight,
    textColor: C.olive,
  },
  {
    value: "viewer" as Role,
    label: "Chỉ xem",
    icon: <Eye style={{ width: 11, height: 11 }} />,
    desc: "Chỉ xem",
    color: C.steelLight,
    textColor: C.steel,
  },
];
const MemberList = () => {
  const [members, setMembers] = useState<Member[]>(existingMembers);
  const shouldScroll = members.length > 3;
  const listMaxHeight = 3 * 50 + 2 * 6;
  return (
    <div style={{ padding: "0 24px 24px" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 10,
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontWeight: 700,
            fontSize: 10,
            color: C.muted,
            letterSpacing: 1.4,
            textTransform: "uppercase",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <Users style={{ width: 12, height: 12 }} /> Thành viên hiện tại
        </div>
        <div
          style={{
            padding: "2px 9px",
            borderRadius: 2,
            background: C.mustardLight,
            fontFamily: font,
            fontWeight: 700,
            fontSize: 10,
            color: C.inkMid,
            border: `1px solid rgba(44,36,22,0.10)`,
            letterSpacing: 0.6,
            textTransform: "uppercase",
          }}
        >
          {members.length} người
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 6,
          maxHeight: shouldScroll ? listMaxHeight : "none",
          overflowY: shouldScroll ? "auto" : "visible",
          paddingRight: shouldScroll ? 4 : 0,
        }}
      >
        {members.map((m) => (
          <MemberRow
            key={m.id}
            member={m}
            onRoleChange={(id, role) =>
              setMembers((prev) =>
                prev.map((m) => (m.id === id ? { ...m, role } : m)),
              )
            }
          />
        ))}
      </div>
    </div>
  );
};

export default MemberList;
/* ─── MemberRow ──────────────────────────────────────────────────────────── */
function MemberRow({
  member,
  onRoleChange,
}: {
  member: Member;
  onRoleChange: (id: string, r: Role) => void;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 11,
        padding: "9px 12px",
        borderRadius: 4,
        background: C.bgLight,
        border: `1px solid rgba(44,36,22,0.07)`,
        transition: `background 0.13s ease`,
      }}
      onMouseEnter={(e) =>
        ((e.currentTarget as HTMLElement).style.background = "#f5e6d3")
      }
      onMouseLeave={(e) =>
        ((e.currentTarget as HTMLElement).style.background = C.bgLight)
      }
    >
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: "50%",
          flexShrink: 0,
          background: member.color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: font,
          fontWeight: 700,
          fontSize: 13,
          color: "#fff",
        }}
      >
        {member.initial}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span
            style={{
              fontFamily: font,
              fontWeight: 700,
              fontSize: 13,
              color: C.ink,
            }}
          >
            {member.name}
          </span>
          {member.isOwner && (
            <span
              style={{
                padding: "1px 7px",
                borderRadius: 2,
                fontSize: 10,
                background: C.mustardLight,
                color: C.inkMid,
                fontWeight: 700,
                border: `1px solid rgba(44,36,22,0.10)`,
                fontFamily: font,
                letterSpacing: 0.5,
                textTransform: "uppercase",
              }}
            >
              Bạn
            </span>
          )}
        </div>
        <div
          style={{
            fontFamily: font,
            fontWeight: 400,
            fontSize: 11,
            color: C.muted,
          }}
        >
          {member.email}
        </div>
      </div>
      {member.isOwner ? (
        <div
          style={{
            padding: "3px 9px",
            borderRadius: 2,
            fontSize: 11,
            background: C.mustardLight,
            color: C.inkMid,
            fontWeight: 700,
            fontFamily: font,
            letterSpacing: 0.5,
            textTransform: "uppercase",
            display: "flex",
            alignItems: "center",
            gap: 4,
            border: `1px solid rgba(44,36,22,0.10)`,
          }}
        >
          <Crown style={{ width: 10, height: 10 }} /> Chủ sở hữu
        </div>
      ) : (
        <RoleDropdown
          small
          value={member.role}
          onChange={(r) => onRoleChange(member.id, r)}
        />
      )}
    </div>
  );
}
/* ─── RoleDropdown ───────────────────────────────────────────────────────── */
function RoleDropdown({
  value,
  onChange,
  small,
}: {
  value: Role;
  onChange: (r: Role) => void;
  small?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const opt = roleOptions.find((r) => r.value === value)!;

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 5,
          padding: small ? "3px 9px" : "6px 12px",
          borderRadius: 3,
          border: `1px solid rgba(44,36,22,0.14)`,
          background: opt.color,
          cursor: "pointer",
          fontFamily: font,
          fontWeight: 700,
          fontSize: small ? 11 : 12,
          color: opt.textColor,
          letterSpacing: 0.4,
          textTransform: "uppercase",
          transition: `all 0.14s ${smooth}`,
        }}
      >
        {opt.icon} {opt.label}
        <ChevronDown style={{ width: 10, height: 10, opacity: 0.6 }} />
      </button>
      {open && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 5px)",
            right: 0,
            background: C.white,
            borderRadius: 4,
            padding: 5,
            border: `1px solid rgba(44,36,22,0.12)`,
            boxShadow:
              "0 8px 24px rgba(44,36,22,0.14), 0 3px 8px rgba(44,36,22,0.08)",
            zIndex: 200,
            minWidth: 155,
            animation: `mcmDropIn 0.16s ${smooth}`,
          }}
        >
          {roleOptions.map((o) => (
            <button
              key={o.value}
              onClick={() => {
                onChange(o.value);
                setOpen(false);
              }}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 8,
                padding: "7px 10px",
                border: "none",
                borderRadius: 3,
                background: value === o.value ? C.bgLight : "transparent",
                cursor: "pointer",
                fontFamily: font,
                fontWeight: 600,
                fontSize: 12,
                color: value === o.value ? C.terra : C.inkMid,
                transition: "all 0.10s ease",
              }}
              onMouseEnter={(e) => {
                if (value !== o.value)
                  (e.currentTarget as HTMLElement).style.background = C.bgLight;
              }}
              onMouseLeave={(e) => {
                if (value !== o.value)
                  (e.currentTarget as HTMLElement).style.background =
                    "transparent";
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                {o.icon} {o.label}
              </span>
              <span
                style={{ fontSize: 10, color: C.muted, letterSpacing: 0.3 }}
              >
                {o.desc}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
