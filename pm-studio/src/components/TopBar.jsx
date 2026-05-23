import { Link, NavLink, useLocation } from 'react-router-dom'

export default function TopBar({ viewer }) {
  const location = useLocation()
  const onPitch = location.pathname === '/'

  return (
    <header className="sticky top-0 z-40 bg-canvas/85 backdrop-blur border-b border-line">
      <div className="max-w-6xl mx-auto px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div
            className="w-8 h-8 rounded-xl"
            style={{ backgroundImage: 'linear-gradient(135deg, #6366F1, #EC4899)' }}
          />
          <div className="leading-tight">
            <div className="font-serif text-xl">PM Studio</div>
            <div className="text-[10px] text-ink3 uppercase tracking-wider">EGRMGMT 512</div>
          </div>
        </Link>

        <nav className="flex items-center gap-1 text-sm">
          <NavItem to="/" exact>Pitch</NavItem>
          <NavItem to="/dashboard">Dashboard</NavItem>
          <NavItem to="/workspace">Workspace</NavItem>
        </nav>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <div className="text-xs text-ink3 leading-tight">{viewer.label}</div>
            <div className="text-sm font-medium leading-tight">{viewer.name}</div>
          </div>
          <div
            className="w-9 h-9 rounded-full text-white flex items-center justify-center text-xs font-semibold"
            style={{ backgroundImage: 'linear-gradient(135deg, #001A4F, #1E3A8A)' }}
          >
            {viewer.initials}
          </div>
        </div>
      </div>
    </header>
  )
}

function NavItem({ to, exact, children }) {
  return (
    <NavLink
      to={to}
      end={exact}
      className={({ isActive }) =>
        `px-3 py-1.5 rounded-full transition-colors ${
          isActive ? 'bg-ink text-white' : 'text-ink2 hover:bg-ink/5'
        }`
      }
    >
      {children}
    </NavLink>
  )
}
