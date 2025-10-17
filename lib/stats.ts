import type { Match, DashboardAverages, WeeklyImprovement } from "./types"

// Compute averages for last N matches
export function computeAverages(matches: Match[], n: number): DashboardAverages {
  const sample = matches.slice(0, n)
  if (sample.length === 0) return { avgACS: 0, avgKD: 0, avgHS: 0 }
  const totals = sample.reduce(
    (acc, m) => {
      acc.acs += m.acs
      acc.kd += m.kd
      acc.hs += m.hs
      return acc
    },
    { acs: 0, kd: 0, hs: 0 },
  )
  return {
    avgACS: round2(totals.acs / sample.length),
    avgKD: round2(totals.kd / sample.length),
    avgHS: round2(totals.hs / sample.length),
  }
}

// Compute week-over-week deltas for ACS/KD/HS from matches
export function computeWeeklyImprovement(matches: Match[]): WeeklyImprovement {
  // Group by ISO year-week
  const byWeek = new Map<string, Match[]>()
  for (const m of matches) {
    const d = new Date(m.played_at)
    const key = isoYearWeekKey(d)
    if (!byWeek.has(key)) byWeek.set(key, [])
    byWeek.get(key)!.push(m)
  }
  // Sort weeks descending (most recent first)
  const weeks = Array.from(byWeek.keys()).sort((a, b) => (a > b ? -1 : 1))
  const [currKey, prevKey] = [weeks[0], weeks[1]]
  if (!currKey || !prevKey) return { acsDelta: 0, kdDelta: 0, hsDelta: 0 }

  const currAvg = computeAverages(byWeek.get(currKey)!, byWeek.get(currKey)!.length)
  const prevAvg = computeAverages(byWeek.get(prevKey)!, byWeek.get(prevKey)!.length)

  return {
    acsDelta: round2(currAvg.avgACS - prevAvg.avgACS),
    kdDelta: round2(currAvg.avgKD - prevAvg.avgKD),
    hsDelta: round2(currAvg.avgHS - prevAvg.avgHS),
  }
}

// Return ISO year-week like "2025-W41"
function isoYearWeekKey(d: Date): string {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
  // Thursday in current week decides the year.
  date.setUTCDate(date.getUTCDate() + 4 - (date.getUTCDay() || 7))
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1))
  const weekNo = Math.ceil(((+date - +yearStart) / 86400000 + 1) / 7)
  return `${date.getUTCFullYear()}-W${weekNo.toString().padStart(2, "0")}`
}

function round2(n: number) {
  return Math.round(n * 100) / 100
}
