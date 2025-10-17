import { NextResponse } from "next/server"
import { getSupabaseServer } from "@/lib/supabase/server"

export async function GET() {
  const supabase = await getSupabaseServer()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ items: [] })

  const { data, error } = await supabase
    .from("goals")
    .select("*")
    .eq("user_id", user.id)
    .order("due_date", { ascending: true })

  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ items: data })
}

export async function POST(req: Request) {
  const supabase = await getSupabaseServer()
  const body = await req.json()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const payload = {
    user_id: user.id,
    period: body.period === "monthly" ? "monthly" : "weekly",
    title: String(body.title || ""),
    target_acs: body.target_acs ?? null,
    target_kd: body.target_kd ?? null,
    target_hs: body.target_hs ?? null,
    due_date: body.due_date,
    completed: false,
  }

  const { data, error } = await supabase.from("goals").insert(payload).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ item: data })
}
