import { NextResponse } from "next/server"
import { getSupabaseServer } from "@/lib/supabase/server"

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const supabase = await getSupabaseServer()
  const body = await req.json()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { data, error } = await supabase
    .from("matches")
    .update({
      played_at: body.played_at,
      map: body.map,
      agent: body.agent,
      acs: Number(body.acs || 0),
      kd: Number(body.kd || 0),
      hs: Number(body.hs || 0),
    })
    .eq("id", params.id)
    .eq("user_id", user.id)
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ item: data })
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const supabase = await getSupabaseServer()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { error } = await supabase.from("matches").delete().eq("id", params.id).eq("user_id", user.id)
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ ok: true })
}
