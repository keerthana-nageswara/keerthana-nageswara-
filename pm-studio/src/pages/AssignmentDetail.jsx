import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { loadAll, assignmentForTeam, decodeAssignmentId, teamMembers } from '../lib/data.js'
import Breadcrumb from '../components/Breadcrumb.jsx'
import ContributorRow from '../components/ContributorRow.jsx'
import { CalendarDays, User, Clock } from 'lucide-react'

export default function AssignmentDetail() {
  const { teamId, assignmentId: encId } = useParams()
  const deliverable = decodeAssignmentId(encId)
  const data = useMemo(loadAll, [])
  const rows = assignmentForTeam(data, teamId, deliverable)
  const members = teamMembers(data, teamId)
  const memberIndex = (name) => members.findIndex(m => m.member === name)

  if (!rows.length) {
    return <div className="max-w-6xl mx-auto px-8 py-16">Assignment not found.</div>
  }

  const top = rows[0]
  const submitter = rows.find(r => r.submitted_by)
  const status = rows[0].status
  const dueDate = rows[0].due_date

  const severe = top.contribution_pct >= 50
  const flagged = !severe && top.contribution_pct >= 45
  let pill = { className: 'pill-green', text: 'Balanced' }
  if (severe) pill = { className: 'pill-red', text: 'Severe imbalance' }
  else if (flagged) pill = { className: 'pill-amber', text: 'Flagged' }

  return (
    <div className="max-w-6xl mx-auto px-8 py-12">
      <Breadcrumb items={[
        { to: '/dashboard', label: 'Dashboard' },
        { to: `/dashboard/team/${teamId}`, label: teamId },
        { label: deliverable }
      ]} />

      <header className="card-hero mb-8">
        <div className="text-xs text-ink3 uppercase tracking-wider mb-3">{teamId} · Deliverable</div>
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <h1 className="font-serif text-5xl">{deliverable}</h1>
          <div className="flex items-center gap-2">
            <span className={`pill ${pill.className}`}>{pill.text}</span>
            <span className="pill pill-ink">{rows.length} contributors</span>
          </div>
        </div>
      </header>

      <section className="grid sm:grid-cols-3 gap-4 mb-10">
        <Summary icon={CalendarDays} label="Due date" value={dueDate} />
        <Summary icon={Clock} label="Status" value={status} tone={status === 'Late' ? 'amber' : 'green'} />
        <Summary icon={User} label="Submitter" value={submitter?.member || '—'} />
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl mb-2">Contributors</h2>
        {rows.map((r, i) => (
          <ContributorRow
            key={r.member}
            rank={i + 1}
            member={r.member}
            role={members.find(m => m.member === r.member)?.role || ''}
            pct={r.contribution_pct}
            paletteIndex={memberIndex(r.member)}
            submitter={r.submitted_by}
            lastTouch={r.last_touch}
          />
        ))}
      </section>
    </div>
  )
}

function Summary({ icon: Icon, label, value, tone }) {
  const toneClass = tone === 'amber' ? 'text-amber' : tone === 'green' ? 'text-green' : 'text-ink'
  return (
    <div className="card">
      <div className="flex items-center gap-2 text-xs text-ink3 uppercase tracking-wider mb-2">
        <Icon size={12} />{label}
      </div>
      <div className={`font-serif text-2xl ${toneClass}`}>{value}</div>
    </div>
  )
}
