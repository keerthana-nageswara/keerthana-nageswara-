import { useNavigate } from 'react-router-dom'
import { gradientFor, initials } from '../lib/colors.js'
import { ArrowUpRight } from 'lucide-react'

export default function TeamCard({ summary }) {
  const navigate = useNavigate()
  const path = `/dashboard/team/${summary.team}`
  const handleKey = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      navigate(path)
    }
  }

  let pill = { className: 'pill-green', text: 'Balanced' }
  if (summary.severe) pill = { className: 'pill-red', text: 'Severe imbalance' }
  else if (summary.flagged) pill = { className: 'pill-amber', text: 'Flagged' }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => navigate(path)}
      onKeyDown={handleKey}
      className="card hover:border-ink/20 hover:shadow-sm transition-all cursor-pointer text-left"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="font-serif text-3xl">{summary.team}</div>
          <div className="text-xs text-ink2 mt-1">{summary.members.length} members · Sprint 3</div>
        </div>
        <span className={`pill ${pill.className}`}>{pill.text}</span>
      </div>

      <div className="flex -space-x-2 mb-4">
        {summary.members.map((m, i) => (
          <div
            key={m.member}
            className="w-8 h-8 rounded-full text-white text-[10px] font-semibold flex items-center justify-center border-2 border-surface"
            style={{ backgroundImage: gradientFor(i) }}
            title={m.member}
          >
            {initials(m.member)}
          </div>
        ))}
      </div>

      <div className="flex h-2 rounded-full overflow-hidden bg-line">
        {summary.members.map((m, i) => (
          <div
            key={m.member}
            style={{
              width: `${m.normPct}%`,
              backgroundImage: gradientFor(i)
            }}
            title={`${m.member}: ${m.normPct}%`}
          />
        ))}
      </div>

      <div className="mt-4 text-sm text-ink2 flex items-center justify-between">
        <span>{summary.note}</span>
        <ArrowUpRight size={16} className="text-ink3" />
      </div>
    </div>
  )
}
