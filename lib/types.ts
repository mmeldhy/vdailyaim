export type Match = {
  id: string
  user_id: string
  played_at: string // ISO date string
  map: string
  agent: string
  acs: number
  kd: number
  hs: number // percentage 0-100
  created_at: string
}

export type Drill = {
  id: string
  user_id: string
  trained_at: string // ISO date string
  mode: string
  score: number
  created_at: string
}

export type Goal = {
  id: string
  user_id: string
  period: "weekly" | "monthly"
  title: string
  target_acs: number | null
  target_kd: number | null
  target_hs: number | null
  due_date: string // ISO date string
  completed: boolean
  created_at: string
}

export type DashboardAverages = {
  avgACS: number
  avgKD: number
  avgHS: number
}

export type WeeklyImprovement = {
  // percentage point deltas or numeric deltas
  acsDelta: number
  kdDelta: number
  hsDelta: number
}
