"use client"

import type React from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MAPS, AGENTS } from "@/lib/constants"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

type Props = {
  onSaved?: () => void
}

export default function MatchForm({ onSaved }: Props) {
  const [open, setOpen] = useState(false)
  const [values, setValues] = useState({
    played_at: new Date().toISOString().slice(0, 10),
    map: "",
    agent: "",
    acs: "",
    kd: "",
    hs: "",
  })

  // Reset form when dialog closes
  useEffect(() => {
    if (!open) {
      setValues({
        played_at: new Date().toISOString().slice(0, 10),
        map: "",
        agent: "",
        acs: "",
        kd: "",
        hs: "",
      })
    }
  }, [open])

  // Send POST to create a match
  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    const payload = {
      ...values,
      acs: Number(values.acs),
      kd: Number(values.kd),
      hs: Number(values.hs),
    }
    const res = await fetch("/api/matches", {
      method: "POST",
      body: JSON.stringify(payload),
    })
    if (res.ok) {
      setOpen(false)
      onSaved?.()
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Add Match</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Match</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleCreate} className="space-y-3">
          <div className="space-y-1">
            <label className="text-sm">Date</label>
            <Input
              type="date"
              value={values.played_at}
              onChange={(e) => setValues((s) => ({ ...s, played_at: e.target.value }))}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-sm">Map</label>
              <Select value={values.map} onValueChange={(v) => setValues((s) => ({ ...s, map: v }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select map" />
                </SelectTrigger>
                <SelectContent>
                  {MAPS.map((m) => (
                    <SelectItem key={m} value={m}>
                      {m}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <label className="text-sm">Agent</label>
              <Select value={values.agent} onValueChange={(v) => setValues((s) => ({ ...s, agent: v }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select agent" />
                </SelectTrigger>
                <SelectContent>
                  {AGENTS.map((a) => (
                    <SelectItem key={a} value={a}>
                      {a}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-sm">ACS</label>
              <Input
                type="number"
                placeholder="240"
                value={values.acs}
                onChange={(e) => setValues((s) => ({ ...s, acs: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm">K/D</label>
              <Input
                type="number"
                step="0.01"
                placeholder="1.20"
                value={values.kd}
                onChange={(e) => setValues((s) => ({ ...s, kd: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm">HS%</label>
              <Input
                type="number"
                step="0.1"
                placeholder="18.5"
                value={values.hs}
                onChange={(e) => setValues((s) => ({ ...s, hs: e.target.value }))}
                required
              />
            </div>
          </div>
          <Button type="submit" className="w-full">
            Save
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
