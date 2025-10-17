"use client"

import type React from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DRILL_MODES } from "@/lib/constants"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

export default function DrillForm({ onSaved }: { onSaved?: () => void }) {
  const [open, setOpen] = useState(false)
  const [values, setValues] = useState({
    trained_at: new Date().toISOString().slice(0, 10),
    mode: "",
    score: "",
  })

  useEffect(() => {
    if (!open) {
      setValues({ trained_at: new Date().toISOString().slice(0, 10), mode: "", score: "" })
    }
  }, [open])

  async function create(e: React.FormEvent) {
    e.preventDefault()
    await fetch("/api/drills", { method: "POST", body: JSON.stringify({ ...values, score: Number(values.score) }) })
    setOpen(false)
    onSaved?.()
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Add Drill</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Drill</DialogTitle>
        </DialogHeader>
        <form onSubmit={create} className="space-y-3">
          <div className="space-y-1">
            <label className="text-sm">Date</label>
            <Input
              type="date"
              value={values.trained_at}
              onChange={(e) => setValues((s) => ({ ...s, trained_at: e.target.value }))}
              required
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm">Mode</label>
            <Select value={values.mode} onValueChange={(v) => setValues((s) => ({ ...s, mode: v }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select mode" />
              </SelectTrigger>
              <SelectContent>
                {DRILL_MODES.map((m) => (
                  <SelectItem key={m} value={m}>
                    {m}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <label className="text-sm">Score</label>
            <Input
              type="number"
              placeholder="e.g., 250"
              value={values.score}
              onChange={(e) => setValues((s) => ({ ...s, score: e.target.value }))}
              required
            />
          </div>
          <Button type="submit" className="w-full">
            Save
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
