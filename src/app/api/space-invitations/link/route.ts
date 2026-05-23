import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import { adminClient } from "@/utils/supabase/admin";

type Role = "admin" | "editor" | "viewer";

const roleSet = new Set<Role>(["admin", "editor", "viewer"]);
const uuidRegex =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as {
    spaceId?: unknown;
    role?: unknown;
  } | null;

  const spaceId = typeof body?.spaceId === "string" ? body.spaceId : "";
  const role = typeof body?.role === "string" ? body.role : "viewer";

  if (!uuidRegex.test(spaceId)) {
    return NextResponse.json({ error: "Invalid space" }, { status: 400 });
  }
  if (!roleSet.has(role as Role)) {
    return NextResponse.json({ error: "Invalid role" }, { status: 400 });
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
    .eq("id", spaceId);

  if (ownedError) {
    return NextResponse.json({ error: ownedError.message }, { status: 500 });
  }

  const { data: memberSpaces, error: memberError } = await adminClient
    .from("space_members")
    .select("space_id,role")
    .eq("user_id", user.id)
    .eq("space_id", spaceId)
    .in("role", ["admin", "editor"]);

  if (memberError) {
    return NextResponse.json({ error: memberError.message }, { status: 500 });
  }

  const allowed =
    (ownedSpaces ?? []).length > 0 || (memberSpaces ?? []).length > 0;
  if (!allowed) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const now = new Date();
  const { data: existingInvites, error: existingError } = await adminClient
    .from("space_invitations")
    .select("id,token,expires_at,role")
    .eq("space_id", spaceId)
    .is("email", null)
    .eq("status", "pending")
    .order("created_at", { ascending: false })
    .limit(1);

  if (existingError) {
    return NextResponse.json({ error: existingError.message }, { status: 500 });
  }

  const existing = (existingInvites ?? [])[0];
  if (existing) {
    const expiresAt = existing.expires_at
      ? new Date(existing.expires_at)
      : null;
    if (!expiresAt || expiresAt > now) {
      return NextResponse.json({ ok: true, token: existing.token });
    }
  }

  const { data: inserted, error: insertError } = await adminClient
    .from("space_invitations")
    .insert({
      space_id: spaceId,
      invited_by: user.id,
      email: null,
      role: role as Role,
    })
    .select("token")
    .single();

  if (insertError) {
    return NextResponse.json({ error: insertError.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true, token: inserted?.token });
}
