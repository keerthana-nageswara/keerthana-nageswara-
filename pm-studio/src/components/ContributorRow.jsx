import { gradientFor, initials } from '../lib/colors.js'

export default function ContributorRow({ rank, member, role, pct, paletteIndex, submitter, lastTouch }) {
  return (
    <div className="card flex items-center gap-6">
      <div className="font-serif text-5xl text-ink3 w-10 text-center">{rank}</div>
      <div
        className="w-12 h-12 rounded-full text-white text-sm font-semibold flex items-center justify-center flex-shrink-0"
        style={{ backgroundImage: gradientFor(paletteIndex) }}
      >
        {initials(member)}
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-medium">{member}</div>
        <div className="text-xs text-ink2">{role}</div>
        <div className="mt-2 h-1.5 bg-line rounded-full overflow-hidden max-w-md">
          <div
            className="h-full rounded-full"
            style={{ width: `${pct}%`, backgroundImage: gradientFor(paletteIndex) }}
          />
        </div>
        <div className="flex items-center gap-2 mt-2">
          {submitter && <span className="pill pill-ink">Submitter</span>}
          {lastTouch && <span className="pill pill-ink">Last active: {lastTouch}</span>}
        </div>
      </div>
      <div className="font-serif text-4xl">{pct}%</div>
    </div>
  )
}
