import { NextResponse } from "next/server"
import { getSupabaseServer } from "@/lib/supabase/server"

// GET /api/matches -> list user's matches (desc)
export async function GET() {
  const supabase = await getSupabaseServer()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ items: [] })

  const { data, error } = await supabase
    .from("matches")
    .select("*")
    .eq("user_id", user.id)
    .order("played_at", { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ items: data })
}

// POST /api/matches -> create new match
export async function POST(req: Request) {
  const supabase = await getSupabaseServer()
  const body = await req.json()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  // Basic payload validation for students to see
  const payload = {
    user_id: user.id,
    played_at: body.played_at,
    map: String(body.map || ""),
    agent: String(body.agent || ""),
    acs: Number(body.acs || 0),
    kd: Number(body.kd || 0),
    hs: Number(body.hs || 0),
  }

  const { data, error } = await supabase.from("matches").insert(payload).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ item: data })
}
