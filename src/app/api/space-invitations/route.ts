import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import { adminClient } from "@/utils/supabase/admin";

type Role = "admin" | "editor" | "viewer";

type InviteRow = {
  space_id: string;
  email: string | null;
  token: string;
};

type MemberRow = {
  id: string;
  email: string;
  full_name: string | null;
};

const roleSet = new Set<Role>(["admin", "editor", "viewer"]);
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const uuidRegex =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function normalizeEmails(input: unknown): string[] {
  if (!Array.isArray(input)) return [];
  const normalized = input
    .map((item) => (typeof item === "string" ? item.trim().toLowerCase() : ""))
    .filter((email) => email && emailRegex.test(email));
  return Array.from(new Set(normalized));
}

function normalizeSpaceIds(input: unknown): string[] {
  if (!Array.isArray(input)) return [];
  const normalized = input
    .map((item) => (typeof item === "string" ? item.trim() : ""))
    .filter((id) => id && uuidRegex.test(id));
  return Array.from(new Set(normalized));
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as {
    emails?: unknown;
    spaceIds?: unknown;
    role?: unknown;
  } | null;

  const emails = normalizeEmails(body?.emails);
  const spaceIds = normalizeSpaceIds(body?.spaceIds);
  const role = typeof body?.role === "string" ? body.role : "";

  if (!roleSet.has(role as Role)) {
    return NextResponse.json({ error: "Invalid role" }, { status: 400 });
  }
  if (emails.length === 0) {
    return NextResponse.json({ error: "No valid emails" }, { status: 400 });
  }
  if (spaceIds.length === 0) {
    return NextResponse.json({ error: "No valid spaces" }, { status: 400 });
  }

  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);
  const { data: userData, error: userError } = await supabase.auth.getUser();
  const user = userData.user;

  if (userError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: ownedSpaces, error: ownedError } = await adminClient
    .from("spaces")
    .select("id")
    .eq("owner_id", user.id)
    .in("id", spaceIds);

  if (ownedError) {
    return NextResponse.json({ error: ownedError.message }, { status: 500 });
  }

  const { data: memberSpaces, error: memberError } = await adminClient
    .from("space_members")
    .select("space_id,role")
    .eq("user_id", user.id)
    .in("space_id", spaceIds)
    .in("role", ["admin", "editor"]);

  if (memberError) {
    return NextResponse.json({ error: memberError.message }, { status: 500 });
  }

  const allowedSpaceIds = new Set<string>([
    ...(ownedSpaces ?? []).map((row) => row.id),
    ...(memberSpaces ?? []).map((row) => row.space_id),
  ]);

  const forbidden = spaceIds.filter((id) => !allowedSpaceIds.has(id));
  if (forbidden.length > 0) {
    return NextResponse.json(
      { error: "Forbidden", forbidden },
      { status: 403 },
    );
  }

  const { data: userRows, error: usersError } = await adminClient
    .from("users")
    .select("id,email,full_name")
    .in("email", emails);

  if (usersError) {
    return NextResponse.json({ error: usersError.message }, { status: 500 });
  }

  const userByEmail = new Map<string, MemberRow>();
  (userRows ?? []).forEach((row) => {
    if (row.email) userByEmail.set(row.email.toLowerCase(), row);
  });

  const knownUserIds = Array.from(userByEmail.values()).map((row) => row.id);

  const existingMemberships = new Set<string>();
  if (knownUserIds.length > 0) {
    const { data: existingRows, error: existingError } = await adminClient
      .from("space_members")
      .select("space_id,user_id")
      .in("space_id", Array.from(allowedSpaceIds))
      .in("user_id", knownUserIds);

    if (existingError) {
      return NextResponse.json(
        { error: existingError.message },
        { status: 500 },
      );
    }

    (existingRows ?? []).forEach((row) => {
      existingMemberships.add(`${row.space_id}:${row.user_id}`);
    });
  }

  const newMembers: Array<{
    space_id: string;
    user_id: string;
    role: Role;
    user_name: string;
  }> = [];
  Array.from(allowedSpaceIds).forEach((spaceId) => {
    userByEmail.forEach((row) => {
      const key = `${spaceId}:${row.id}`;
      if (!existingMemberships.has(key)) {
        newMembers.push({
          space_id: spaceId,
          user_id: row.id,
          role: role as Role,
          user_name: row.full_name || row.email.split("@")[0] || "Member",
        });
      }
    });
  });

  if (newMembers.length > 0) {
    const { error: insertMembersError } = await adminClient
      .from("space_members")
      .insert(newMembers);

    if (insertMembersError) {
      return NextResponse.json(
        { error: insertMembersError.message },
        { status: 500 },
      );
    }
  }

  const inviteEmails = emails.filter((email) => !userByEmail.has(email));
  let invites: InviteRow[] = [];

  if (inviteEmails.length > 0) {
    const now = new Date();
    const { data: existingInvites, error: invitesError } = await adminClient
      .from("space_invitations")
      .select("space_id,email,token,expires_at,status")
      .in("space_id", Array.from(allowedSpaceIds))
      .in("email", inviteEmails)
      .eq("status", "pending");

    if (invitesError) {
      return NextResponse.json(
        { error: invitesError.message },
        { status: 500 },
      );
    }

    const activeByKey = new Map<string, InviteRow>();
    (existingInvites ?? []).forEach((row) => {
      if (!row.email) return;
      const expiresAt = row.expires_at ? new Date(row.expires_at) : null;
      if (expiresAt && expiresAt <= now) return;
      activeByKey.set(`${row.space_id}:${row.email.toLowerCase()}`, {
        space_id: row.space_id,
        email: row.email,
        token: row.token,
      });
    });

    const newInviteRows: Array<{
      space_id: string;
      invited_by: string;
      email: string;
      role: Role;
    }> = [];

    Array.from(allowedSpaceIds).forEach((spaceId) => {
      inviteEmails.forEach((email) => {
        const key = `${spaceId}:${email}`;
        if (!activeByKey.has(key)) {
          newInviteRows.push({
            space_id: spaceId,
            invited_by: user.id,
            email,
            role: role as Role,
          });
        }
      });
    });

    let insertedInvites: InviteRow[] = [];
    if (newInviteRows.length > 0) {
      const { data: inserted, error: insertInviteError } = await adminClient
        .from("space_invitations")
        .insert(newInviteRows)
        .select("space_id,email,token");

      if (insertInviteError) {
        return NextResponse.json(
          { error: insertInviteError.message },
          { status: 500 },
        );
      }

      insertedInvites = (inserted ?? []).map((row) => ({
        space_id: row.space_id,
        email: row.email,
        token: row.token,
      }));
    }

    invites = [...activeByKey.values(), ...insertedInvites];
  }

  const added = newMembers.length;
  const skipped = existingMemberships.size;

  return NextResponse.json({
    ok: true,
    added,
    invited: invites.length,
    skipped,
    invites,
  });
}
