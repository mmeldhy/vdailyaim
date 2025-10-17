"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

type Item = { idx: number; acs: number; kd: number; hs: number }

export default function PerformanceChart({ items }: { items: Item[] }) {
  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={items} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis dataKey="idx" stroke="var(--color-muted-foreground)" />
          <YAxis stroke="var(--color-muted-foreground)" />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="acs" stroke="var(--color-chart-1)" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="kd" stroke="var(--color-chart-2)" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="hs" stroke="var(--color-chart-3)" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
