import { useNavigate } from 'react-router-dom'
import { assignmentId } from '../lib/data.js'
import { CalendarDays, ArrowUpRight } from 'lucide-react'

export default function AssignmentCard({ summary }) {
  const navigate = useNavigate()
  const path = `/dashboard/assignment/${assignmentId(summary.name)}`
  const total = summary.teamCount
  const severe = summary.severeTeams
  const flagged = summary.flaggedTeams
  const balanced = summary.balancedTeams

  const sevPct = (severe / total) * 100
  const flagPct = (flagged / total) * 100
  const balPct = (balanced / total) * 100

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => navigate(path)}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigate(path) } }}
      className="card hover:border-ink/20 hover:shadow-sm transition-all cursor-pointer"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="font-serif text-2xl leading-tight">{summary.name}</div>
          <div className="flex items-center gap-1 text-xs text-ink2 mt-1">
            <CalendarDays size={12} /> Due {summary.due_date}
          </div>
        </div>
        <Donut severe={severe} flagged={flagged} balanced={balanced} total={total} />
      </div>

      <div className="space-y-2 text-sm">
        <Row color="bg-red" label="Severe" value={severe} pct={sevPct} />
        <Row color="bg-amber" label="Flagged" value={flagged} pct={flagPct} />
        <Row color="bg-green" label="Balanced" value={balanced} pct={balPct} />
      </div>

      <div className="mt-4 text-xs text-ink2 flex items-center justify-between">
        <span>{summary.late > 0 ? `${summary.late} late submission${summary.late === 1 ? '' : 's'}` : 'All on time'}</span>
        <ArrowUpRight size={14} className="text-ink3" />
      </div>
    </div>
  )
}

function Row({ color, label, value, pct }) {
  return (
    <div className="flex items-center gap-2">
      <div className={`w-2 h-2 rounded-full ${color}`} />
      <div className="text-xs text-ink2 w-20">{label}</div>
      <div className="flex-1 h-1.5 bg-line rounded-full overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <div className="text-xs text-ink2 w-6 text-right">{value}</div>
    </div>
  )
}

function Donut({ severe, flagged, balanced, total }) {
  const size = 60
  const r = 24
  const c = 2 * Math.PI * r
  const sev = severe / total
  const flag = flagged / total
  const bal = balanced / total
  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#EEEEEC" strokeWidth="8" />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#00A86B" strokeWidth="8"
        strokeDasharray={`${bal * c} ${c}`} strokeDashoffset={0} />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#F59E0B" strokeWidth="8"
        strokeDasharray={`${flag * c} ${c}`} strokeDashoffset={-bal * c} />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#DC2626" strokeWidth="8"
        strokeDasharray={`${sev * c} ${c}`} strokeDashoffset={-(bal + flag) * c} />
    </svg>
  )
}
