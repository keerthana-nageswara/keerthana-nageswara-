import { useState } from 'react'
import Breadcrumb from '../components/Breadcrumb.jsx'
import { gradientFor, initials } from '../lib/colors.js'
import { Send, Sparkles, FileText, Users, MessageSquare, BookOpen, ArrowUpCircle, Lock } from 'lucide-react'

const TEAM_MEMBERS = [
  { name: 'Aanya Sharma', role: 'PM Lead' },
  { name: 'Ben Carter', role: 'Research' },
  { name: 'Marco Diaz', role: 'Engineering' },
  { name: 'Priya Rao', role: 'Design' }
]

const INITIAL_SCRATCH = [
  { author: 'ai', text: 'Let\'s sharpen your Hill statement. Who is it for, what will they be able to do, and what\'s the WOW?' },
  { author: 'aanya', text: 'Helios is building a tool for incoming engineering students who feel overwhelmed by course selection.' },
  { author: 'ai', text: 'Good start. Try the formula: WHO — first-semester engineering students. WHAT — pick a course load they can defend in 30 seconds. WOW — they walk in confident, not lost. Does that land?' },
  { author: 'aanya', text: 'Yes — but the WOW should be measurable. "Cuts advising-meeting prep time in half."' },
  { author: 'ai', text: 'Now it\'s testable. Want me to help you draft three customer questions to validate the WOW?' }
]

const INITIAL_TEAM = [
  {
    author: 'Aanya Sharma',
    timestamp: '2h ago',
    title: 'Posted draft Hill statement v3',
    body: 'Incoming engineering students will pick a defensible course load in 30 sec, cutting advising prep in half.',
    tag: 'Hill draft'
  },
  {
    author: 'Ben Carter',
    timestamp: '5h ago',
    title: 'Interview notes — 3 students, 1 advisor',
    body: 'All three students mentioned "I don\'t know what I don\'t know" as the biggest friction. Advisor confirmed.',
    tag: 'Research'
  },
  {
    author: 'Priya Rao',
    timestamp: 'Yesterday',
    title: 'Three flow sketches for course-picker',
    body: 'Linked to the Figma. Flow B (constraint-first) felt fastest in the hallway test.',
    tag: 'Design'
  },
  {
    author: 'Marco Diaz',
    timestamp: 'No activity this sprint yet',
    silent: true
  }
]

export default function Workspace() {
  const [scratch, setScratch] = useState(INITIAL_SCRATCH)
  const [team, setTeam] = useState(INITIAL_TEAM)
  const [input, setInput] = useState('')
  const [promoted, setPromoted] = useState(false)

  function sendPrompt() {
    const text = input.trim()
    if (!text) return
    const next = [...scratch, { author: 'aanya', text }]
    const aiReply = {
      author: 'ai',
      text: 'Noted. I\'ll keep iterating from there — try a follow-up to test it against your Day 6 interview transcript.'
    }
    setScratch([...next, aiReply])
    setInput('')
  }

  function promoteDraft() {
    const lastAanya = [...scratch].reverse().find(s => s.author === 'aanya')
    if (!lastAanya) return
    const card = {
      author: 'Aanya Sharma',
      timestamp: 'Just now',
      title: 'Promoted from scratch',
      body: lastAanya.text,
      tag: '+1 contribution',
      promoted: true
    }
    const next = [card, ...team.filter(t => !t.promoted)]
    setTeam(next)
    setPromoted(true)
    setTimeout(() => setPromoted(false), 1200)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8">
      <DeviceFrame>
        <div className="grid grid-cols-12 min-h-[700px]">
          <Sidebar />
          <div className="col-span-12 md:col-span-9 lg:col-span-10 p-6 md:p-8 overflow-y-auto">
            <Breadcrumb items={[
              { label: 'Helios' }, { label: 'Studio' }, { label: 'Hill statement' }
            ]} />

            <header className="mb-6 flex items-start justify-between gap-4 flex-wrap">
              <div>
                <div className="text-xs text-ink3 uppercase tracking-wider mb-2">Sprint 3 · Week 6</div>
                <h1 className="font-serif text-4xl md:text-5xl leading-tight">What problem is worth solving?</h1>
              </div>
              <button onClick={promoteDraft} className="btn-primary">
                <ArrowUpCircle size={16} />
                {promoted ? 'Promoted!' : 'Promote draft'}
              </button>
            </header>

            <div className="grid lg:grid-cols-2 gap-4">
              <ScratchPanel scratch={scratch} input={input} setInput={setInput} sendPrompt={sendPrompt} />
              <TeamPanel team={team} />
            </div>
          </div>
        </div>
      </DeviceFrame>
    </div>
  )
}

function DeviceFrame({ children }) {
  return (
    <div className="rounded-3xl border border-line bg-surface shadow-sm overflow-hidden">
      <div className="h-9 border-b border-line flex items-center px-4 gap-2 bg-canvas/60">
        <div className="w-3 h-3 rounded-full bg-red/40" />
        <div className="w-3 h-3 rounded-full bg-amber/40" />
        <div className="w-3 h-3 rounded-full bg-green/40" />
        <div className="ml-4 text-xs text-ink3">pmstudio.duke.edu / helios / studio</div>
      </div>
      {children}
    </div>
  )
}

function Sidebar() {
  const navItems = [
    { icon: Sparkles, label: 'Studio', active: true },
    { icon: FileText, label: 'Assignments' },
    { icon: Users, label: 'Team' },
    { icon: BookOpen, label: 'Interview practice' }
  ]
  const assignments = [
    { name: 'Hill statement', due: 'Mar 4', active: true },
    { name: 'Market sizing', due: 'Feb 18', done: true },
    { name: 'Customer interviews', due: 'Feb 25', done: true },
    { name: 'Prototype review', due: 'Mar 11' }
  ]
  return (
    <aside className="col-span-12 md:col-span-3 lg:col-span-2 border-r border-line bg-canvas/40 p-4">
      <div className="mb-6">
        <div className="font-serif text-2xl">Helios</div>
        <div className="text-xs text-ink3">Sprint 3 · Week 6</div>
      </div>

      <nav className="space-y-1 mb-6">
        {navItems.map(({ icon: Icon, label, active }) => (
          <button
            key={label}
            className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-colors ${
              active ? 'bg-ink text-white' : 'text-ink2 hover:bg-ink/5'
            }`}
          >
            <Icon size={14} />{label}
          </button>
        ))}
      </nav>

      <div className="text-[10px] text-ink3 uppercase tracking-wider mb-2 px-3">Assignments</div>
      <div className="space-y-0.5">
        {assignments.map(a => (
          <div
            key={a.name}
            className={`px-3 py-2 rounded-xl text-xs ${a.active ? 'bg-indigo/5 border border-indigo/20' : ''}`}
          >
            <div className={`font-medium ${a.done ? 'text-ink3 line-through' : 'text-ink'}`}>{a.name}</div>
            <div className="text-ink3">Due {a.due}</div>
          </div>
        ))}
      </div>
    </aside>
  )
}

function ScratchPanel({ scratch, input, setInput, sendPrompt }) {
  return (
    <div
      className="rounded-2xl p-5 flex flex-col"
      style={{ backgroundImage: 'linear-gradient(160deg, #EEF2FF 0%, #FCE7F3 100%)' }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Sparkles size={14} className="text-indigo" />
          <div className="text-sm font-medium">Personal scratch</div>
        </div>
        <span className="pill bg-white/70 text-ink2 text-[10px]">
          <Lock size={10} /> Private to Aanya
        </span>
      </div>

      <div className="flex-1 space-y-3 mb-4 overflow-y-auto max-h-[420px] pr-1">
        {scratch.map((msg, i) => (
          <Bubble key={i} msg={msg} />
        ))}
      </div>

      <form
        onSubmit={(e) => { e.preventDefault(); sendPrompt() }}
        className="flex items-center gap-2 bg-white/80 backdrop-blur rounded-full p-1.5 border border-white/60"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Iterate on the Hill statement..."
          className="flex-1 bg-transparent px-3 py-1.5 text-sm focus:outline-none"
        />
        <button type="submit" className="btn-primary !px-3 !py-1.5" aria-label="Send">
          <Send size={14} />
        </button>
      </form>
    </div>
  )
}

function Bubble({ msg }) {
  const isAi = msg.author === 'ai'
  return (
    <div className={`flex gap-2 ${isAi ? '' : 'flex-row-reverse'}`}>
      <div
        className="w-7 h-7 rounded-full text-white text-[10px] font-semibold flex items-center justify-center flex-shrink-0"
        style={{
          backgroundImage: isAi
            ? 'linear-gradient(135deg, #6366F1, #EC4899)'
            : gradientFor(0)
        }}
      >
        {isAi ? <Sparkles size={12} /> : 'A'}
      </div>
      <div className={`max-w-[78%] rounded-2xl px-3 py-2 text-sm leading-snug ${
        isAi ? 'bg-white/80 text-ink' : 'bg-ink text-white'
      }`}>
        {msg.text}
      </div>
    </div>
  )
}

function TeamPanel({ team }) {
  return (
    <div className="rounded-2xl bg-surface border border-line p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Users size={14} className="text-ink" />
          <div className="text-sm font-medium">Team workspace</div>
        </div>
        <span className="pill pill-ink text-[10px]"><MessageSquare size={10}/> Visible to Helios</span>
      </div>

      <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
        {team.map((entry, i) => {
          const memberIndex = TEAM_MEMBERS.findIndex(m => m.name === entry.author)
          return (
            <div
              key={i}
              className={`p-3 rounded-xl border ${
                entry.promoted ? 'border-indigo/40 bg-indigo/5' : 'border-line bg-canvas/40'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-7 h-7 rounded-full text-white text-[10px] font-semibold flex items-center justify-center"
                  style={{ backgroundImage: gradientFor(memberIndex >= 0 ? memberIndex : 0) }}
                >
                  {initials(entry.author)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium leading-tight">{entry.author}</div>
                  <div className="text-[10px] text-ink3">{entry.timestamp}</div>
                </div>
                {entry.tag && (
                  <span className={`pill text-[10px] ${entry.promoted ? 'bg-indigo text-white' : 'pill-ink'}`}>
                    {entry.tag}
                  </span>
                )}
              </div>
              {entry.silent ? (
                <div className="text-xs italic text-ink3 pl-9">No contributions logged this sprint.</div>
              ) : (
                <div className="pl-9">
                  {entry.title && <div className="text-sm font-medium leading-snug">{entry.title}</div>}
                  {entry.body && <div className="text-xs text-ink2 mt-1 leading-snug">{entry.body}</div>}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
