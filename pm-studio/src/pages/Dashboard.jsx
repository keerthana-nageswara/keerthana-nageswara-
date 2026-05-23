import { useMemo } from 'react'
import { loadAll, summariseTeams, summariseAssignments, findInsights, totalsForDashboard } from '../lib/data.js'
import MetricCard from '../components/MetricCard.jsx'
import TeamCard from '../components/TeamCard.jsx'
import AssignmentCard from '../components/AssignmentCard.jsx'
import Heatmap from '../components/Heatmap.jsx'
import InsightRow from '../components/InsightRow.jsx'

export default function Dashboard() {
  const data = useMemo(loadAll, [])
  const teams = summariseTeams(data)
  const assignments = summariseAssignments(data)
  const insights = findInsights(data)
  const totals = totalsForDashboard(data)

  return (
    <div className="max-w-6xl mx-auto px-8 py-16">
      <header className="mb-12">
        <div className="text-xs text-ink3 uppercase tracking-wider mb-3">Faculty dashboard · Sprint 3</div>
        <h1 className="font-serif text-5xl md:text-6xl leading-tight max-w-3xl">
          Where's the <span className="brand-gradient">real work</span> happening?
        </h1>
        <p className="text-ink2 mt-4 max-w-2xl">
          Six teams, twenty-four students, four deliverables this sprint. Patterns that used to take a one-on-one to surface, now visible at a glance.
        </p>
      </header>

      <section className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12">
        <MetricCard label="Active teams" value={totals.active} sub="All six reporting" />
        <MetricCard label="On track" value={totals.onTrack} tone="green" sub="Balanced contribution" />
        <MetricCard label="Flagged" value={totals.flagged} tone="red" sub="Imbalance detected" />
        <MetricCard label="Silent students" value={totals.silent} tone="amber" sub="Below 15% avg" />
        <MetricCard label="Late submissions" value={totals.late} tone="amber" sub="This sprint" />
      </section>

      <section className="grid lg:grid-cols-5 gap-6 mb-12">
        <div className="card lg:col-span-2">
          <div className="flex items-baseline justify-between mb-2">
            <div className="font-serif text-2xl">Patterns this week</div>
            <span className="text-xs text-ink3">{insights.length} signals</span>
          </div>
          <div className="text-xs text-ink2 mb-4">Auto-detected. Click to investigate.</div>
          <div className="space-y-1 max-h-[420px] overflow-y-auto -mx-3">
            {insights.map((insight, i) => (
              <InsightRow key={i} insight={insight} />
            ))}
          </div>
        </div>

        <div className="lg:col-span-3">
          <Heatmap data={data} />
        </div>
      </section>

      <section className="mb-12">
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="font-serif text-3xl">Assignments</h2>
          <div className="text-xs text-ink2">Tap a card to see all six teams compared</div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {assignments.map(a => <AssignmentCard key={a.name} summary={a} />)}
        </div>
      </section>

      <section>
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="font-serif text-3xl">Teams</h2>
          <div className="text-xs text-ink2">Tap a card to see members + activity + assignments</div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {teams.map(t => <TeamCard key={t.team} summary={t} />)}
        </div>
      </section>
    </div>
  )
}
