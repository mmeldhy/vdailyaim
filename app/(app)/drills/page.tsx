import DrillForm from "@/components/drill-form"
import DrillsTable from "@/components/drills-table"

export default function DrillsPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Drills</h1>
        <DrillForm />
      </div>
      <DrillsTable />
    </div>
  )
}
