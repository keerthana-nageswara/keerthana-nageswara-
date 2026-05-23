import { useState, createContext, useContext } from 'react'
import { Routes, Route } from 'react-router-dom'
import TopBar from './components/TopBar.jsx'
import Pitch from './pages/Pitch.jsx'
import Dashboard from './pages/Dashboard.jsx'
import TeamDetail from './pages/TeamDetail.jsx'
import AssignmentDetail from './pages/AssignmentDetail.jsx'
import AssignmentAll from './pages/AssignmentAll.jsx'
import Workspace from './pages/Workspace.jsx'
import { Users } from 'lucide-react'

const ViewerContext = createContext(null)
export function useViewer() {
  return useContext(ViewerContext)
}

const VIEWERS = [
  { id: 'faculty', label: 'Faculty', name: 'Prof. Rick Thomas', initials: 'RT' },
  { id: 'ta', label: 'TA', name: 'Keerthana', initials: 'KN' },
  { id: 'student', label: 'Student', name: 'Aanya Sharma', initials: 'AS' }
]

export default function App() {
  const [viewerId, setViewerId] = useState('faculty')
  const viewer = VIEWERS.find(v => v.id === viewerId)

  return (
    <ViewerContext.Provider value={{ viewer, setViewerId }}>
      <div className="min-h-screen flex flex-col">
        <TopBar viewer={viewer} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Pitch />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/dashboard/team/:teamId" element={<TeamDetail />} />
            <Route path="/dashboard/team/:teamId/assignment/:assignmentId" element={<AssignmentDetail />} />
            <Route path="/dashboard/assignment/:assignmentId" element={<AssignmentAll />} />
            <Route path="/workspace" element={<Workspace />} />
          </Routes>
        </main>
        <ViewerToggle current={viewerId} onChange={setViewerId} />
      </div>
    </ViewerContext.Provider>
  )
}

function ViewerToggle({ current, onChange }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="fixed bottom-6 right-6 z-50">
      {open && (
        <div className="mb-2 bg-surface border border-line rounded-2xl shadow-xl p-2 w-56">
          <div className="text-xs text-ink3 px-3 py-2 uppercase tracking-wide">View as</div>
          {VIEWERS.map(v => (
            <button
              key={v.id}
              onClick={() => { onChange(v.id); setOpen(false) }}
              className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-colors ${
                current === v.id ? 'bg-ink/5 font-medium' : 'hover:bg-ink/5'
              }`}
            >
              <div>{v.label}</div>
              <div className="text-xs text-ink3">{v.name}</div>
            </button>
          ))}
        </div>
      )}
      <button
        onClick={() => setOpen(o => !o)}
        className="btn-primary shadow-lg"
        aria-label="Switch viewer"
      >
        <Users size={16} />
        View as {VIEWERS.find(v => v.id === current)?.label}
      </button>
    </div>
  )
}
