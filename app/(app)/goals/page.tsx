import GoalForm from "@/components/goal-form"
import GoalsTable from "@/components/goals-table"

export default function GoalsPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Goals</h1>
        <GoalForm />
      </div>
      <GoalsTable />
    </div>
  )
}
