import { useNavigate } from 'react-router-dom'
import { assignmentId, listAssignments, listTeams } from '../lib/data.js'

export default function Heatmap({ data }) {
  const navigate = useNavigate()
  const teams = listTeams(data)
  const assignments = listAssignments(data)

  function cellFor(team, assignment) {
    const rows = data.contribs.filter(c => c.team === team && c.deliverable === assignment)
    if (!rows.length) return { tone: 'empty', top: 0 }
    const top = Math.max(...rows.map(r => r.contribution_pct))
    if (top >= 50) return { tone: 'red', top }
    if (top >= 45) return { tone: 'amber', top }
    return { tone: 'green', top }
  }

  const toneClass = {
    red: 'bg-red/80 hover:bg-red',
    amber: 'bg-amber/80 hover:bg-amber',
    green: 'bg-green/80 hover:bg-green',
    empty: 'bg-line'
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-sm font-medium">Contribution heatmap</div>
          <div className="text-xs text-ink3">Each cell shows top contributor share</div>
        </div>
        <div className="flex items-center gap-3 text-[10px] text-ink2">
          <Legend color="bg-green" label="Balanced" />
          <Legend color="bg-amber" label="Flagged" />
          <Legend color="bg-red" label="Severe" />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr>
              <th className="text-left text-ink3 font-normal pb-2 pr-3"></th>
              {assignments.map(a => (
                <th key={a} className="text-left text-ink3 font-normal pb-2 pr-2 truncate max-w-[120px]">{a}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {teams.map(team => (
              <tr key={team}>
                <td className="py-1 pr-3 text-ink2 font-medium whitespace-nowrap">{team}</td>
                {assignments.map(a => {
                  const cell = cellFor(team, a)
                  return (
                    <td key={a} className="py-1 pr-2">
                      <button
                        onClick={() => navigate(`/dashboard/team/${team}/assignment/${assignmentId(a)}`)}
                        className={`w-full h-7 rounded ${toneClass[cell.tone]} text-white text-[10px] font-semibold transition-colors`}
                        title={`${team} · ${a}: top ${cell.top}%`}
                      >
                        {cell.top}%
                      </button>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Legend({ color, label }) {
  return (
    <span className="flex items-center gap-1">
      <span className={`w-2 h-2 rounded-sm ${color}`} />{label}
    </span>
  )
}
