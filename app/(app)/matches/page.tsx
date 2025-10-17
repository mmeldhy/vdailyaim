import MatchForm from "@/components/match-form"
import MatchesTable from "@/components/matches-table"

export default function MatchesPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Matches</h1>
        <MatchForm />
      </div>
      <MatchesTable />
    </div>
  )
}
