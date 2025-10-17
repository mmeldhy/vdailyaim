"use client"

import useSWR from "swr"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function DrillsTable() {
  const { data, mutate } = useSWR("/api/drills", fetcher)

  async function remove(id: string) {
    await fetch(`/api/drills/${id}`, { method: "DELETE" })
    mutate()
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Mode</TableHead>
            <TableHead>Score</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {(data?.items ?? []).map((d: any) => (
            <TableRow key={d.id}>
              <TableCell>{new Date(d.trained_at).toLocaleDateString()}</TableCell>
              <TableCell>{d.mode}</TableCell>
              <TableCell>{d.score}</TableCell>
              <TableCell className="text-right">
                <Button size="sm" variant="destructive" onClick={() => remove(d.id)}>
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
          {(!data || (data.items?.length ?? 0) === 0) && (
            <TableRow>
              <TableCell colSpan={4} className="text-center text-muted-foreground">
                No drills yet.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
