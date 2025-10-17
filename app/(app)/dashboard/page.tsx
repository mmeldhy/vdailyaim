import { getSupabaseServer } from "@/lib/supabase/server"
import { computeAverages, computeWeeklyImprovement } from "@/lib/stats"
import { StatCard } from "@/components/dashboard-stats"
import PerformanceChart from "@/components/performance-chart"

export default async function DashboardPage() {
  const supabase = await getSupabaseServer()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Fetch last 20 matches (enough for chart and averages)
  const { data: matches } = await supabase
    .from("matches")
    .select("*")
    .eq("user_id", user!.id)
    .order("played_at", { ascending: false })
    .limit(20)

  const list = matches ?? []
  const avg = computeAverages(list, 10)
  const wek = computeWeeklyImprovement(list)

  const chartItems = list
    .slice(0, 12) // last 12 matches for chart
    .map((m, i) => ({
      idx: list.length - i, // reverse-ish index for x-axis
      acs: m.acs,
      kd: m.kd,
      hs: m.hs,
    }))
    .reverse()

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-pretty">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Avg ACS (10)" value={avg.avgACS} />
        <StatCard title="Avg K/D (10)" value={avg.avgKD} />
        <StatCard title="Avg HS% (10)" value={avg.avgHS} suffix="%" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="ACS Δ (WoW)" value={wek.acsDelta} />
        <StatCard title="K/D Δ (WoW)" value={wek.kdDelta} />
        <StatCard title="HS% Δ (WoW)" value={wek.hsDelta} suffix="%" />
      </div>

      <section className="space-y-2">
        <h2 className="text-lg font-medium">Performance Trend</h2>
        <PerformanceChart items={chartItems} />
      </section>
    </div>
  )
}
