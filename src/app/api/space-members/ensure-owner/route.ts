import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import { adminClient } from "@/utils/supabase/admin";

export async function POST() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data: userData, error: userError } = await supabase.auth.getUser();
  const user = userData.user;

  if (userError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: publicUser } = await adminClient
    .from("users")
    .select("full_name")
    .eq("id", user.id)
    .maybeSingle();

  const userName = publicUser?.full_name || user.user_metadata?.full_name || user.email?.split("@")[0] || "Member";

  const { data: ownedSpaces, error: spacesError } = await adminClient
    .from("spaces")
    .select("id")
    .eq("owner_id", user.id);

  if (spacesError) {
    return NextResponse.json({ error: spacesError.message }, { status: 500 });
  }

  const rows = (ownedSpaces ?? []).map((space) => ({
    space_id: space.id,
    user_id: user.id,
    role: "admin",
    user_name: userName,
  }));

  if (rows.length === 0) {
    return NextResponse.json({ ok: true, inserted: 0 });
  }

  const { error: upsertError } = await adminClient
    .from("space_members")
    .upsert(rows, { onConflict: "space_id,user_id" });

  if (upsertError) {
    return NextResponse.json({ error: upsertError.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true, inserted: rows.length });
}
