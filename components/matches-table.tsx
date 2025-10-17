"use client"

import type React from "react"

import useSWR from "swr"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function MatchesTable() {
  const { data, mutate } = useSWR("/api/matches", fetcher)
  const [editing, setEditing] = useState<any | null>(null)

  async function remove(id: string) {
    await fetch(`/api/matches/${id}`, { method: "DELETE" })
    mutate()
  }

  async function update(e: React.FormEvent) {
    e.preventDefault()
    const payload = {
      played_at: editing.played_at,
      map: editing.map,
      agent: editing.agent,
      acs: Number(editing.acs),
      kd: Number(editing.kd),
      hs: Number(editing.hs),
    }
    await fetch(`/api/matches/${editing.id}`, { method: "PUT", body: JSON.stringify(payload) })
    setEditing(null)
    mutate()
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Map</TableHead>
            <TableHead>Agent</TableHead>
            <TableHead>ACS</TableHead>
            <TableHead>K/D</TableHead>
            <TableHead>HS%</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {(data?.items ?? []).map((m: any) => (
            <TableRow key={m.id}>
              <TableCell>{new Date(m.played_at).toLocaleDateString()}</TableCell>
              <TableCell>{m.map}</TableCell>
              <TableCell>{m.agent}</TableCell>
              <TableCell>{m.acs}</TableCell>
              <TableCell>{m.kd}</TableCell>
              <TableCell>{m.hs}</TableCell>
              <TableCell className="text-right space-x-2">
                <Dialog open={editing?.id === m.id} onOpenChange={(o) => !o && setEditing(null)}>
                  <DialogTrigger asChild>
                    <Button size="sm" variant="secondary" onClick={() => setEditing({ ...m })}>
                      Edit
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Edit Match</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={update} className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-sm">Date</label>
                          <Input
                            type="date"
                            value={editing?.played_at?.slice(0, 10) || ""}
                            onChange={(e) => setEditing((s: any) => ({ ...s, played_at: e.target.value }))}
                            required
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-sm">Map</label>
                          <Input
                            value={editing?.map || ""}
                            onChange={(e) => setEditing((s: any) => ({ ...s, map: e.target.value }))}
                            required
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="space-y-1">
                          <label className="text-sm">Agent</label>
                          <Input
                            value={editing?.agent || ""}
                            onChange={(e) => setEditing((s: any) => ({ ...s, agent: e.target.value }))}
                            required
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-sm">ACS</label>
                          <Input
                            type="number"
                            value={editing?.acs ?? ""}
                            onChange={(e) => setEditing((s: any) => ({ ...s, acs: e.target.value }))}
                            required
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-sm">K/D</label>
                          <Input
                            type="number"
                            step="0.01"
                            value={editing?.kd ?? ""}
                            onChange={(e) => setEditing((s: any) => ({ ...s, kd: e.target.value }))}
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-sm">HS%</label>
                        <Input
                          type="number"
                          step="0.1"
                          value={editing?.hs ?? ""}
                          onChange={(e) => setEditing((s: any) => ({ ...s, hs: e.target.value }))}
                          required
                        />
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button type="button" variant="secondary" onClick={() => setEditing(null)}>
                          Cancel
                        </Button>
                        <Button type="submit">Save</Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
                <Button size="sm" variant="destructive" onClick={() => remove(m.id)}>
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
          {(!data || (data.items?.length ?? 0) === 0) && (
            <TableRow>
              <TableCell colSpan={7} className="text-center text-muted-foreground">
                No matches yet.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
