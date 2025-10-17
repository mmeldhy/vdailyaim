"use client"

import useSWR from "swr"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function GoalsTable() {
  const { data, mutate } = useSWR("/api/goals", fetcher)

  async function toggleComplete(goal: any) {
    await fetch(`/api/goals/${goal.id}`, {
      method: "PUT",
      body: JSON.stringify({ completed: !goal.completed }),
    })
    mutate()
  }

  async function remove(id: string) {
    await fetch(`/api/goals/${id}`, { method: "DELETE" })
    mutate()
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Period</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Targets</TableHead>
            <TableHead>Due</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {(data?.items ?? []).map((g: any) => (
            <TableRow key={g.id}>
              <TableCell className="capitalize">{g.period}</TableCell>
              <TableCell>{g.title}</TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {[
                  g.target_acs ? `ACS ${g.target_acs}` : null,
                  g.target_kd ? `K/D ${g.target_kd}` : null,
                  g.target_hs ? `HS ${g.target_hs}%` : null,
                ]
                  .filter(Boolean)
                  .join(" • ")}
              </TableCell>
              <TableCell>{new Date(g.due_date).toLocaleDateString()}</TableCell>
              <TableCell>{g.completed ? "Completed" : "Open"}</TableCell>
              <TableCell className="text-right space-x-2">
                <Button size="sm" variant="secondary" onClick={() => toggleComplete(g)}>
                  {g.completed ? "Mark Open" : "Mark Done"}
                </Button>
                <Button size="sm" variant="destructive" onClick={() => remove(g.id)}>
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
          {(!data || (data.items?.length ?? 0) === 0) && (
            <TableRow>
              <TableCell colSpan={6} className="text-center text-muted-foreground">
                No goals yet.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
