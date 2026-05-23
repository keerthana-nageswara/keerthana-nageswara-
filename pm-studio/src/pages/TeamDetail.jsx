import { useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { loadAll, summariseTeams, teamActivity, teamAssignments, assignmentId } from '../lib/data.js'
import Breadcrumb from '../components/Breadcrumb.jsx'
import ActivityChart from '../components/ActivityChart.jsx'
import { gradientFor, initials } from '../lib/colors.js'
import { CalendarDays, User, Clock } from 'lucide-react'

export default function TeamDetail() {
  const { teamId } = useParams()
  const navigate = useNavigate()
  const data = useMemo(loadAll, [])
  const summary = summariseTeams(data).find(t => t.team === teamId)
  const { series, byMember } = teamActivity(data, teamId)
  const assignments = teamAssignments(data, teamId)

  if (!summary) {
    return <div className="max-w-6xl mx-auto px-8 py-16">Team not found.</div>
  }

  let pill = { className: 'pill-green', text: 'Balanced' }
  if (summary.severe) pill = { className: 'pill-red', text: 'Severe imbalance' }
  else if (summary.flagged) pill = { className: 'pill-amber', text: 'Flagged' }

  return (
    <div className="max-w-6xl mx-auto px-8 py-12">
      <Breadcrumb items={[
        { to: '/dashboard', label: 'Dashboard' },
        { label: teamId }
      ]} />

      <header className="card-hero mb-8">
        <div className="text-xs text-ink3 uppercase tracking-wider mb-3">Team detail · Sprint 3</div>
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <h1 className="font-serif text-6xl">{teamId}</h1>
          <div className="flex items-center gap-2">
            <span className={`pill ${pill.className}`}>{pill.text}</span>
            <span className="pill pill-ink">{summary.members.length} members</span>
            <span className="pill pill-ink">Spread: {summary.gap} pts</span>
          </div>
        </div>
        <p className="text-ink2 mt-4 max-w-2xl">{summary.note}</p>
      </header>

      <section className="mb-10">
        <h2 className="font-serif text-2xl mb-4">Members</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {summary.members.map((m, i) => (
            <div key={m.member} className="card flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-full text-white text-sm font-semibold flex items-center justify-center flex-shrink-0"
                style={{ backgroundImage: gradientFor(i) }}
              >
                {initials(m.member)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium">{m.member}</div>
                <div className="text-xs text-ink2">{m.role}</div>
                <div className="mt-2 h-1.5 bg-line rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${m.normPct}%`, backgroundImage: gradientFor(i) }}
                  />
                </div>
              </div>
              <div className="font-serif text-3xl">{m.normPct}%</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <ActivityChart series={series} members={Object.keys(byMember)} />
      </section>

      <section>
        <h2 className="font-serif text-2xl mb-4">Assignments</h2>
        <div className="card overflow-hidden p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-ink3 uppercase tracking-wider border-b border-line">
                <th className="text-left p-4 font-normal">Deliverable</th>
                <th className="text-left p-4 font-normal">Due</th>
                <th className="text-left p-4 font-normal">Top share</th>
                <th className="text-left p-4 font-normal">Submitter</th>
                <th className="text-left p-4 font-normal">Status</th>
              </tr>
            </thead>
            <tbody>
              {assignments.map(a => {
                const path = `/dashboard/team/${teamId}/assignment/${assignmentId(a.name)}`
                const flagPill =
                  a.flag === 'severe' ? 'pill-red' :
                  a.flag === 'flagged' ? 'pill-amber' : 'pill-green'
                return (
                  <tr
                    key={a.name}
                    role="button"
                    tabIndex={0}
                    onClick={() => navigate(path)}
                    onKeyDown={(e) => { if (e.key === 'Enter') navigate(path) }}
                    className="border-b border-line last:border-0 hover:bg-ink/[0.02] cursor-pointer"
                  >
                    <td className="p-4 font-medium">{a.name}</td>
                    <td className="p-4 text-ink2"><span className="flex items-center gap-1.5"><CalendarDays size={12} />{a.due_date}</span></td>
                    <td className="p-4"><span className={`pill ${flagPill}`}>{a.top}%</span></td>
                    <td className="p-4 text-ink2"><span className="flex items-center gap-1.5"><User size={12} />{a.submitter}</span></td>
                    <td className="p-4 text-ink2"><span className="flex items-center gap-1.5"><Clock size={12} />{a.status}</span></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
