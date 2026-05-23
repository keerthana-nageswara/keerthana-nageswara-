export default function MetricCard({ label, value, sub, tone = 'ink' }) {
  const toneClasses = {
    ink: 'text-ink',
    red: 'text-red',
    amber: 'text-amber',
    green: 'text-green',
    indigo: 'text-indigo'
  }
  return (
    <div className="card">
      <div className="text-xs text-ink3 uppercase tracking-wider mb-2">{label}</div>
      <div className={`font-serif text-4xl ${toneClasses[tone]}`}>{value}</div>
      {sub && <div className="text-xs text-ink2 mt-2">{sub}</div>}
    </div>
  )
}
