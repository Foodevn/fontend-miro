import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import { adminClient } from "@/utils/supabase/admin";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as {
    token?: unknown;
  } | null;
  const token = typeof body?.token === "string" ? body.token.trim() : "";

  if (!token) {
    return NextResponse.json({ error: "Missing token" }, { status: 400 });
  }

  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);
  const { data: userData, error: userError } = await supabase.auth.getUser();
  const user = userData.user;

  if (userError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: invite, error: inviteError } = await adminClient
    .from("space_invitations")
    .select("id,space_id,email,role,status,expires_at")
    .eq("token", token)
    .maybeSingle();

  if (inviteError) {
    return NextResponse.json({ error: inviteError.message }, { status: 500 });
  }
  if (!invite) {
    return NextResponse.json({ error: "Invite not found" }, { status: 404 });
  }

  if (invite.status !== "pending") {
    return NextResponse.json(
      { error: "Invite is not active" },
      { status: 400 },
    );
  }

  if (invite.expires_at) {
    const expiresAt = new Date(invite.expires_at);
    if (expiresAt <= new Date()) {
      await adminClient
        .from("space_invitations")
        .update({ status: "expired" })
        .eq("id", invite.id);
      return NextResponse.json({ error: "Invite expired" }, { status: 410 });
    }
  }

  if (invite.email && user.email) {
    if (invite.email.toLowerCase() !== user.email.toLowerCase()) {
      return NextResponse.json(
        { error: "Invite email mismatch" },
        { status: 403 },
      );
    }
  }

  const { data: publicUser, error: publicUserError } = await adminClient
    .from("users")
    .select("id, full_name")
    .eq("id", user.id)
    .maybeSingle();

  if (publicUserError) {
    return NextResponse.json(
      { error: publicUserError.message },
      { status: 500 },
    );
  }
  if (!publicUser) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const { data: existingMember, error: memberError } = await adminClient
    .from("space_members")
    .select("id")
    .eq("space_id", invite.space_id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (memberError) {
    return NextResponse.json({ error: memberError.message }, { status: 500 });
  }

  if (!existingMember) {
    const { error: insertError } = await adminClient
      .from("space_members")
      .insert({
        space_id: invite.space_id,
        user_id: user.id,
        role: invite.role,
        user_name: publicUser.full_name || user.email?.split("@")[0] || "Member",
      });

    if (insertError) {
      return NextResponse.json({ error: insertError.message }, { status: 500 });
    }
  }

  const { error: updateError } = await adminClient
    .from("space_invitations")
    .update({ status: "accepted" })
    .eq("id", invite.id);

  if (updateError) {
    return NextResponse.json({ error: updateError.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true, spaceId: invite.space_id });
}
