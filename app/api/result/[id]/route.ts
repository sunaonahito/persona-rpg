import { supabaseAdmin } from "@/lib/supabase";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!supabaseAdmin) {
    return Response.json({ error: "Database not configured" }, { status: 503 });
  }

  const { id } = await params;

  const { data, error } = await supabaseAdmin
    .from("diagnosis_sessions")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) {
    return Response.json({ error: "Session not found" }, { status: 404 });
  }

  return Response.json(data);
}
