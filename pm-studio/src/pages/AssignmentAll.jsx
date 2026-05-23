import { useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { loadAll, decodeAssignmentId, listTeams, assignmentId } from '../lib/data.js'
import Breadcrumb from '../components/Breadcrumb.jsx'
import { gradientFor, initials } from '../lib/colors.js'
import { CalendarDays, User, ArrowUpRight } from 'lucide-react'

export default function AssignmentAll() {
  const { assignmentId: encId } = useParams()
  const deliverable = decodeAssignmentId(encId)
  const navigate = useNavigate()
  const data = useMemo(loadAll, [])
  const teams = listTeams(data)

  const teamViews = teams.map(team => {
    const rows = data.contribs
      .filter(c => c.team === team && c.deliverable === deliverable)
      .sort((a, b) => b.contribution_pct - a.contribution_pct)
    const submitter = rows.find(r => r.submitted_by)
    const top = rows[0]
    const bottom = rows[rows.length - 1]
    const status = rows[0]?.status
    const due = rows[0]?.due_date
    const severe = top && top.contribution_pct >= 50
    const flagged = top && !severe && top.contribution_pct >= 45
    return { team, rows, submitter, top, bottom, status, due, severe, flagged }
  })

  const sample = teamViews[0]

  return (
    <div className="max-w-6xl mx-auto px-8 py-12">
      <Breadcrumb items={[
        { to: '/dashboard', label: 'Dashboard' },
        { label: deliverable }
      ]} />

      <header className="card-hero mb-8">
        <div className="text-xs text-ink3 uppercase tracking-wider mb-3">Deliverable · all teams</div>
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <h1 className="font-serif text-5xl">{deliverable}</h1>
          <div className="flex items-center gap-2">
            <span className="pill pill-ink"><CalendarDays size={12} className="mr-1"/>Due {sample?.due}</span>
            <span className="pill pill-ink">{teams.length} teams</span>
          </div>
        </div>
        <p className="text-ink2 mt-4 max-w-2xl">
          One deliverable, every team compared. Top vs bottom contributor surfaces imbalance instantly.
        </p>
      </header>

      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {teamViews.map(view => (
          <TeamView key={view.team} view={view} deliverable={deliverable} navigate={navigate} data={data} />
        ))}
      </section>
    </div>
  )
}

function TeamView({ view, deliverable, navigate, data }) {
  const path = `/dashboard/team/${view.team}/assignment/${assignmentId(deliverable)}`
  const members = data.teams.filter(t => t.team === view.team)
  let pill = { className: 'pill-green', text: 'Balanced' }
  if (view.severe) pill = { className: 'pill-red', text: 'Severe' }
  else if (view.flagged) pill = { className: 'pill-amber', text: 'Flagged' }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => navigate(path)}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigate(path) } }}
      className="card hover:border-ink/20 hover:shadow-sm transition-all cursor-pointer"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="font-serif text-2xl">{view.team}</div>
        <span className={`pill ${pill.className}`}>{pill.text}</span>
      </div>

      <div className="flex h-2 rounded-full overflow-hidden bg-line mb-4">
        {view.rows.map((r) => {
          const i = members.findIndex(m => m.member === r.member)
          return (
            <div
              key={r.member}
              style={{ width: `${r.contribution_pct}%`, backgroundImage: gradientFor(i) }}
              title={`${r.member}: ${r.contribution_pct}%`}
            />
          )
        })}
      </div>

      <div className="space-y-1.5 text-xs">
        <div className="flex items-center justify-between text-ink2">
          <span>Top contributor</span>
          <span className="font-medium text-ink">{view.top?.member.split(' ')[0]} · {view.top?.contribution_pct}%</span>
        </div>
        <div className="flex items-center justify-between text-ink2">
          <span>Bottom contributor</span>
          <span className="font-medium text-ink">{view.bottom?.member.split(' ')[0]} · {view.bottom?.contribution_pct}%</span>
        </div>
        <div className="flex items-center justify-between text-ink2">
          <span>Submitter</span>
          <span className="font-medium text-ink flex items-center gap-1"><User size={12} />{view.submitter?.member.split(' ')[0] || '—'}</span>
        </div>
        <div className="flex items-center justify-between text-ink2">
          <span>Status</span>
          <span className={`font-medium ${view.status === 'Late' ? 'text-amber' : 'text-green'}`}>{view.status}</span>
        </div>
      </div>

      <div className="mt-3 text-xs text-ink3 flex items-center justify-end">
        <ArrowUpRight size={14} />
      </div>
    </div>
  )
}
