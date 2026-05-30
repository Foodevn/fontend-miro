import { NextResponse } from "next/server";
import { adminClient } from "@/utils/supabase/admin";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get("token");

  if (!token) {
    return NextResponse.json({ error: "Missing token" }, { status: 400 });
  }

  const { data: invite, error: inviteError } = await adminClient
    .from("space_invitations")
    .select(`
      id,
      role,
      status,
      expires_at,
      space:spaces (
        id,
        name
      ),
      inviter:users!invited_by (
        full_name,
        email
      )
    `)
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
      { error: `Invite is already ${invite.status}` },
      { status: 400 },
    );
  }

  if (invite.expires_at) {
    const expiresAt = new Date(invite.expires_at);
    if (expiresAt <= new Date()) {
      return NextResponse.json({ error: "Invite expired" }, { status: 410 });
    }
  }

  return NextResponse.json({
    spaceName: (invite.space as any)?.name,
    role: invite.role,
    inviterName: (invite.inviter as any)?.full_name || (invite.inviter as any)?.email,
  });
}
