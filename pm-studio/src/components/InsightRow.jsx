import { useNavigate } from 'react-router-dom'
import { AlertTriangle, AlertCircle, CheckCircle2, ArrowUpRight } from 'lucide-react'

const ICONS = { red: AlertTriangle, amber: AlertCircle, green: CheckCircle2 }
const BG = { red: 'bg-red/10 text-red', amber: 'bg-amber/10 text-amber', green: 'bg-green/10 text-green' }

export default function InsightRow({ insight }) {
  const navigate = useNavigate()
  const Icon = ICONS[insight.severity] || AlertCircle
  return (
    <button
      onClick={() => insight.route && navigate(insight.route)}
      className="w-full text-left flex items-start gap-3 p-3 rounded-xl hover:bg-ink/5 transition-colors group"
    >
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${BG[insight.severity]}`}>
        <Icon size={16} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium leading-snug">{insight.headline}</div>
        <div className="text-xs text-ink2 mt-1 leading-snug">{insight.detail}</div>
      </div>
      <ArrowUpRight size={14} className="text-ink3 group-hover:text-ink mt-1" />
    </button>
  )
}
