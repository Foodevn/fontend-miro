import { cookies } from "next/headers";
import DashboardClient from "./DashboardClient";
import { createClient } from "@/utils/supabase/server";
import { Space } from "@/type/Space";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data } = await supabase
    .from("spaces")
    .select("id,name,color,icon,slug")
    .order("updated_at", { ascending: false });

  return <DashboardClient initialSpaces={(data ?? []) as Space[]} />;
}
