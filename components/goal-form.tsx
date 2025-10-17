"use client"

import type React from "react"
import { GOAL_PRESETS } from "@/lib/constants"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

export default function GoalForm({ onSaved }: { onSaved?: () => void }) {
  const [open, setOpen] = useState(false)
  const [values, setValues] = useState({
    period: "weekly",
    title: "",
    target_acs: "",
    target_kd: "",
    target_hs: "",
    due_date: new Date().toISOString().slice(0, 10),
  })
  const [preset, setPreset] = useState<string>("")

  useEffect(() => {
    if (!open) {
      setValues({
        period: "weekly",
        title: "",
        target_acs: "",
        target_kd: "",
        target_hs: "",
        due_date: new Date().toISOString().slice(0, 10),
      })
      setPreset("")
    }
  }, [open])

  async function create(e: React.FormEvent) {
    e.preventDefault()
    await fetch("/api/goals", {
      method: "POST",
      body: JSON.stringify({
        ...values,
        target_acs: values.target_acs ? Number(values.target_acs) : null,
        target_kd: values.target_kd ? Number(values.target_kd) : null,
        target_hs: values.target_hs ? Number(values.target_hs) : null,
      }),
    })
    setOpen(false)
    onSaved?.()
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Add Goal</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Goal</DialogTitle>
        </DialogHeader>
        <form onSubmit={create} className="space-y-3">
          <div className="space-y-1">
            <label className="text-sm">Period</label>
            <Select
              value={values.period}
              onValueChange={(v) => setValues((s) => ({ ...s, period: v as "weekly" | "monthly" }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <label className="text-sm">Title Preset</label>
            <Select
              value={preset}
              onValueChange={(v) => {
                setPreset(v)
                if (v !== "Custom...") {
                  setValues((s) => ({ ...s, title: v }))
                } else {
                  setValues((s) => ({ ...s, title: "" }))
                }
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select preset" />
              </SelectTrigger>
              <SelectContent>
                {GOAL_PRESETS.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
                <SelectItem value="Custom...">Custom...</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {preset === "Custom..." && (
            <div className="space-y-1">
              <label className="text-sm">Custom Title</label>
              <Input
                placeholder="e.g., Reach 250 ACS avg"
                value={values.title}
                onChange={(e) => setValues((s) => ({ ...s, title: e.target.value }))}
                required
              />
            </div>
          )}
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-sm">Target ACS</label>
              <Input
                type="number"
                value={values.target_acs}
                onChange={(e) => setValues((s) => ({ ...s, target_acs: e.target.value }))}
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm">Target K/D</label>
              <Input
                type="number"
                step="0.01"
                value={values.target_kd}
                onChange={(e) => setValues((s) => ({ ...s, target_kd: e.target.value }))}
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm">Target HS%</label>
              <Input
                type="number"
                step="0.1"
                value={values.target_hs}
                onChange={(e) => setValues((s) => ({ ...s, target_hs: e.target.value }))}
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-sm">Due Date</label>
            <Input
              type="date"
              value={values.due_date}
              onChange={(e) => setValues((s) => ({ ...s, due_date: e.target.value }))}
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
