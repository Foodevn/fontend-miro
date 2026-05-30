import { NextResponse } from "next/server";
import { adminClient } from "@/utils/supabase/admin";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as {
    token?: unknown;
  } | null;
  const token = typeof body?.token === "string" ? body.token.trim() : "";

  if (!token) {
    return NextResponse.json({ error: "Missing token" }, { status: 400 });
  }

  const { data: invite, error: inviteError } = await adminClient
    .from("space_invitations")
    .select("id, status")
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
      { error: "Invite is no longer active" },
      { status: 400 },
    );
  }

  // We use 'expired' status to mark it as no longer valid for joining
  const { error: updateError } = await adminClient
    .from("space_invitations")
    .update({ status: "expired" })
    .eq("id", invite.id);

  if (updateError) {
    return NextResponse.json({ error: updateError.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
