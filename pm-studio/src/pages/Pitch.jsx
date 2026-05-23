import { Link, useNavigate } from 'react-router-dom'
import { useMemo } from 'react'
import NavStrip from '../components/NavStrip.jsx'
import { loadAll, summariseTeams, findInsights, totalsForDashboard } from '../lib/data.js'
import { gradientFor, initials } from '../lib/colors.js'
import InsightRow from '../components/InsightRow.jsx'
import {
  Sparkles, Users, Eye, ArrowRight, Quote, AlertTriangle,
  Layers, GitBranch, ListChecks, CheckCircle2, XCircle, Wrench,
  TrendingUp, Activity, Telescope, ArrowUpCircle, MessageSquare
} from 'lucide-react'

const SECTIONS = [
  { id: 'hero', label: 'Overview' },
  { id: 'problem', label: 'Problem' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'workspace', label: 'Workspace' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'signal', label: 'Signal flow' },
  { id: 'scope', label: 'Scope' },
  { id: 'decisions', label: 'Decisions' }
]

export default function Pitch() {
  const data = useMemo(loadAll, [])
  const teams = summariseTeams(data)
  const insights = findInsights(data).slice(0, 3)
  const totals = totalsForDashboard(data)

  return (
    <>
      <NavStrip sections={SECTIONS} />

      <Hero />
      <Problem />
      <Architecture />
      <WorkspaceMini />
      <DashboardPreview teams={teams} insights={insights} totals={totals} />
      <SignalFlow />
      <Scope />
      <Decisions />

      <footer className="border-t border-line">
        <div className="max-w-6xl mx-auto px-8 py-10 text-xs text-ink3 flex items-center justify-between">
          <span>PM Studio · EGRMGMT 512 · Spring 2026</span>
          <span>Prepared for Prof. Rick Thomas</span>
        </div>
      </footer>
    </>
  )
}

function Hero() {
  return (
    <section id="hero" className="max-w-6xl mx-auto px-8 pt-20 pb-24">
      <div className="text-xs text-ink3 uppercase tracking-wider mb-6">Duke EGRMGMT 512 · Product Management</div>
      <h1 className="font-serif text-5xl md:text-7xl leading-[1.05] max-w-4xl">
        Make the <span className="brand-gradient">invisible work</span> visible —
        without rebuilding Canvas.
      </h1>
      <p className="text-lg md:text-xl text-ink2 mt-8 max-w-2xl leading-relaxed">
        PM Studio gives every student a private AI scratch space, every team a shared workspace,
        and faculty a dashboard that surfaces who is actually doing the work.
      </p>
      <div className="flex flex-wrap gap-3 mt-8">
        <Link to="/dashboard" className="btn-primary">
          Open the dashboard <ArrowRight size={16} />
        </Link>
        <Link to="/workspace" className="btn-ghost">
          Tour the workspace <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  )
}

function Problem() {
  return (
    <section id="problem" className="border-t border-line bg-surface">
      <div className="max-w-6xl mx-auto px-8 py-20">
        <div className="text-xs text-ink3 uppercase tracking-wider mb-3">The problem</div>
        <h2 className="font-serif text-4xl md:text-5xl leading-tight max-w-3xl mb-12">
          One student submits. Everyone gets the grade. The rest is guesswork.
        </h2>

        <div className="grid lg:grid-cols-3 gap-6">
          <QuoteCard />
          <ProblemCard
            icon={Eye}
            tone="amber"
            title="Only the submitter is visible"
            body="Canvas records who clicked submit. It does not record who shaped the argument, ran the interview, or rewrote the slide."
          />
          <ProblemCard
            icon={AlertTriangle}
            tone="red"
            title="Carriers and coasters look the same"
            body="A student doing 60% looks identical to a student doing 25%. Neither pattern gets flagged until peer reviews — too late to intervene."
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mt-6">
          <ProblemCard
            icon={Activity}
            tone="ink"
            title="Faculty have no shared view"
            body="Six teams, twenty-four students, four-month course. Status only surfaces in one-on-ones. By then, the sprint is over."
          />
          <ProblemCard
            icon={MessageSquare}
            tone="indigo"
            title="AI use is invisible to the team"
            body="Students already use ChatGPT to draft. Without a shared trail, the team cannot build on it and the professor cannot see learning happen."
          />
          <ProblemCard
            icon={Users}
            tone="pink"
            title="Real teamwork is process, not output"
            body="Grades reward the deliverable. PM Studio surfaces the work that produced it, so feedback can target the actual gap."
          />
        </div>
      </div>
    </section>
  )
}

function QuoteCard() {
  return (
    <div className="card-hero lg:col-span-1 relative overflow-hidden">
      <Quote className="absolute top-4 right-4 text-ink3/30" size={48} />
      <div className="text-xs text-ink3 uppercase tracking-wider mb-3">Prof. Rick Thomas</div>
      <p className="font-serif text-2xl leading-snug">
        "I want to see what's happening across teams — not just what got submitted, but who actually did the work."
      </p>
      <div className="mt-6 text-xs text-ink2">Faculty briefing · January 2026</div>
    </div>
  )
}

function ProblemCard({ icon: Icon, tone, title, body }) {
  const toneBg = {
    amber: 'bg-amber/10 text-amber',
    red: 'bg-red/10 text-red',
    ink: 'bg-ink/5 text-ink',
    indigo: 'bg-indigo/10 text-indigo',
    pink: 'bg-pink/10 text-pink'
  }
  return (
    <div className="card">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${toneBg[tone]}`}>
        <Icon size={20} />
      </div>
      <div className="font-medium text-lg mb-2">{title}</div>
      <div className="text-sm text-ink2 leading-relaxed">{body}</div>
    </div>
  )
}

function Architecture() {
  const layers = [
    {
      title: 'Existing tools',
      subtitle: 'Already great. Keep using them.',
      items: ['Canvas (assignments + grades)', 'ChatGPT (drafting)', 'Aha! (roadmaps)', 'Figma, Slack, Notion'],
      tone: 'bg-canvas border-line'
    },
    {
      title: 'PM Studio',
      subtitle: 'The thin layer that connects them.',
      items: ['Personal AI scratch', 'Shared team workspace', 'Promotion flow (draft → team)', 'Signal computation'],
      tone: 'text-white',
      gradient: true
    },
    {
      title: 'Views',
      subtitle: 'Right surface for each role.',
      items: ['Faculty dashboard', 'TA contribution drill-downs', 'Student progress mirror', 'Sprint retrospective export'],
      tone: 'bg-canvas border-line'
    }
  ]
  return (
    <section id="architecture" className="border-t border-line">
      <div className="max-w-6xl mx-auto px-8 py-20">
        <div className="text-xs text-ink3 uppercase tracking-wider mb-3">Architecture</div>
        <h2 className="font-serif text-4xl md:text-5xl leading-tight max-w-3xl mb-4">
          Three layers. Don't rebuild what already works.
        </h2>
        <p className="text-ink2 mb-12 max-w-2xl">
          The constraint is: do not duplicate work that has standalone value. PM Studio is the middle layer that wraps existing tools and exposes signal.
        </p>

        <div className="grid md:grid-cols-3 gap-4 items-stretch">
          {layers.map((layer, i) => (
            <div key={layer.title} className="relative">
              <div
                className={`rounded-3xl p-6 h-full border ${layer.gradient ? 'border-transparent' : layer.tone}`}
                style={layer.gradient ? { backgroundImage: 'linear-gradient(135deg, #6366F1 0%, #EC4899 100%)' } : {}}
              >
                <div className={`text-xs uppercase tracking-wider mb-2 ${layer.gradient ? 'text-white/70' : 'text-ink3'}`}>
                  Layer {i + 1}
                </div>
                <div className={`font-serif text-3xl mb-2 ${layer.gradient ? 'text-white' : 'text-ink'}`}>
                  {layer.title}
                </div>
                <div className={`text-sm mb-4 ${layer.gradient ? 'text-white/85' : 'text-ink2'}`}>
                  {layer.subtitle}
                </div>
                <ul className="space-y-2">
                  {layer.items.map(item => (
                    <li
                      key={item}
                      className={`text-sm flex items-start gap-2 ${layer.gradient ? 'text-white/95' : 'text-ink2'}`}
                    >
                      <span className={`mt-1.5 w-1 h-1 rounded-full flex-shrink-0 ${layer.gradient ? 'bg-white/80' : 'bg-ink/40'}`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function WorkspaceMini() {
  return (
    <section id="workspace" className="border-t border-line bg-surface">
      <div className="max-w-6xl mx-auto px-8 py-20">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <div className="text-xs text-ink3 uppercase tracking-wider mb-3">For students</div>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight max-w-3xl">
              A private space to think. A shared space to build.
            </h2>
          </div>
          <Link to="/workspace" className="btn-ghost">
            Full workspace <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid lg:grid-cols-2 gap-4">
          <div
            className="rounded-3xl p-6"
            style={{ backgroundImage: 'linear-gradient(160deg, #EEF2FF 0%, #FCE7F3 100%)' }}
          >
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={14} className="text-indigo" />
              <div className="text-sm font-medium">Personal scratch</div>
              <span className="pill bg-white/70 text-ink2 text-[10px] ml-auto">Private</span>
            </div>
            <div className="space-y-2">
              <Bubble side="ai" text="What's the WOW for first-semester engineers?" />
              <Bubble side="me" text='"Walks in confident, not lost." Measurable: cuts advising prep in half.' />
              <Bubble side="ai" text="Strong. Want me to draft three validation questions?" />
            </div>
            <div className="mt-4 text-xs text-ink2">
              Iterate with AI as long as you want. Nothing leaves until you promote it.
            </div>
          </div>

          <div className="rounded-3xl p-6 bg-canvas border border-line">
            <div className="flex items-center gap-2 mb-3">
              <Users size={14} className="text-ink" />
              <div className="text-sm font-medium">Team workspace</div>
              <span className="pill pill-ink text-[10px] ml-auto">Visible to Helios</span>
            </div>
            <div className="space-y-2">
              <MiniCard initials="AS" name="Aanya" tag="Hill draft" body="Cuts advising prep in half." />
              <MiniCard initials="BC" name="Ben" tag="Research" body="3 student interviews, 1 advisor." />
              <MiniCard initials="PR" name="Priya" tag="Design" body="Three flow sketches, B tested best." />
              <MiniCard initials="MD" name="Marco" tag="—" body="No activity this sprint yet." silent />
            </div>
            <div className="mt-4 text-xs text-ink2">
              One promotion = one logged contribution. Carriers visible. Silence visible.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Bubble({ side, text }) {
  const isMe = side === 'me'
  return (
    <div className={`flex gap-2 ${isMe ? 'flex-row-reverse' : ''}`}>
      <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px]"
        style={{ backgroundImage: isMe ? gradientFor(0) : 'linear-gradient(135deg,#6366F1,#EC4899)' }}>
        {isMe ? 'A' : <Sparkles size={11} />}
      </div>
      <div className={`max-w-[80%] text-sm rounded-2xl px-3 py-1.5 ${
        isMe ? 'bg-ink text-white' : 'bg-white/80 text-ink'
      }`}>{text}</div>
    </div>
  )
}

function MiniCard({ initials: ini, name, tag, body, silent }) {
  return (
    <div className="bg-surface rounded-xl border border-line p-3 flex items-start gap-3">
      <div
        className="w-7 h-7 rounded-full text-white text-[10px] font-semibold flex items-center justify-center"
        style={{ backgroundImage: gradientFor(['AS','BC','PR','MD'].indexOf(ini)) }}
      >
        {ini}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 text-sm">
          <span className="font-medium">{name}</span>
          {tag !== '—' && <span className="pill pill-ink text-[10px]">{tag}</span>}
        </div>
        <div className={`text-xs mt-0.5 ${silent ? 'italic text-ink3' : 'text-ink2'}`}>{body}</div>
      </div>
    </div>
  )
}

function DashboardPreview({ teams, insights, totals }) {
  return (
    <section id="dashboard" className="border-t border-line">
      <div className="max-w-6xl mx-auto px-8 py-20">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <div className="text-xs text-ink3 uppercase tracking-wider mb-3">For faculty</div>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight max-w-3xl">
              The dashboard you wished Canvas had.
            </h2>
          </div>
          <Link to="/dashboard" className="btn-primary">
            Open the dashboard <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <MiniMetric label="Teams" value={totals.active} />
          <MiniMetric label="On track" value={totals.onTrack} tone="text-green" />
          <MiniMetric label="Flagged" value={totals.flagged} tone="text-red" />
          <MiniMetric label="Silent" value={totals.silent} tone="text-amber" />
          <MiniMetric label="Late" value={totals.late} tone="text-amber" />
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          <div className="card lg:col-span-2">
            <div className="font-serif text-2xl mb-2">Patterns this week</div>
            <div className="text-xs text-ink2 mb-4">Top three signals — full list in the dashboard.</div>
            <div className="space-y-1 -mx-3">
              {insights.map((insight, i) => <InsightRow key={i} insight={insight} />)}
            </div>
          </div>
          <div className="card lg:col-span-3">
            <div className="font-serif text-2xl mb-2">Teams at a glance</div>
            <div className="text-xs text-ink2 mb-4">Hover any bar to see member contribution.</div>
            <div className="space-y-3">
              {teams.map(t => (
                <div key={t.team} className="flex items-center gap-3">
                  <div className="font-medium text-sm w-20 truncate">{t.team}</div>
                  <div className="flex-1 flex h-2 rounded-full overflow-hidden bg-line">
                    {t.members.map((m, i) => (
                      <div
                        key={m.member}
                        style={{ width: `${m.normPct}%`, backgroundImage: gradientFor(i) }}
                        title={`${m.member}: ${m.normPct}%`}
                      />
                    ))}
                  </div>
                  <div className="text-xs text-ink2 w-16 text-right">{t.severe ? 'Severe' : t.flagged ? 'Flagged' : 'Balanced'}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function MiniMetric({ label, value, tone = 'text-ink' }) {
  return (
    <div className="card !p-4">
      <div className="text-[10px] text-ink3 uppercase tracking-wider">{label}</div>
      <div className={`font-serif text-3xl ${tone}`}>{value}</div>
    </div>
  )
}

function SignalFlow() {
  const steps = [
    { icon: Sparkles, title: 'Student drafts', body: 'Aanya iterates with AI in her private scratch.' },
    { icon: ArrowUpCircle, title: 'Promotes to team', body: 'One click moves the draft into Helios\'s shared space.' },
    { icon: Telescope, title: 'Signal computed', body: 'PM Studio tallies contribution by deliverable and member.' },
    { icon: TrendingUp, title: 'Faculty sees pattern', body: 'Orion flags red. Helios shows Marco silent. Prof acts.' }
  ]
  return (
    <section id="signal" className="border-t border-line bg-surface">
      <div className="max-w-6xl mx-auto px-8 py-20">
        <div className="text-xs text-ink3 uppercase tracking-wider mb-3">Signal flow</div>
        <h2 className="font-serif text-4xl md:text-5xl leading-tight max-w-3xl mb-12">
          From a private prompt to a faculty-visible pattern in four steps.
        </h2>

        <div className="grid md:grid-cols-4 gap-4">
          {steps.map((step, i) => (
            <div key={step.title} className="card relative">
              <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-ink text-white text-sm flex items-center justify-center font-serif">
                {i + 1}
              </div>
              <div className="w-10 h-10 rounded-xl bg-indigo/10 text-indigo flex items-center justify-center mb-4">
                <step.icon size={20} />
              </div>
              <div className="font-medium mb-2">{step.title}</div>
              <div className="text-sm text-ink2 leading-relaxed">{step.body}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Scope() {
  const rows = [
    { kind: 'build', label: 'Build', items: ['Personal scratch + AI', 'Shared team workspace', 'Promotion flow', 'Faculty dashboard', 'Signal computation'] },
    { kind: 'wrap', label: 'Wrap', items: ['Canvas (assignment + grade pull)', 'ChatGPT-style AI for scratch', 'Aha! / Figma references', 'Slack reminders for silent students'] },
    { kind: 'skip', label: 'Skip', items: ['Custom grading engine', 'New LMS', 'Real-time chat', 'Roadmap tool', 'Native mobile app'] }
  ]
  const meta = {
    build: { icon: Wrench, tone: 'bg-green/10 text-green', border: 'border-green/30' },
    wrap: { icon: Layers, tone: 'bg-indigo/10 text-indigo', border: 'border-indigo/30' },
    skip: { icon: XCircle, tone: 'bg-red/10 text-red', border: 'border-red/30' }
  }
  return (
    <section id="scope" className="border-t border-line">
      <div className="max-w-6xl mx-auto px-8 py-20">
        <div className="text-xs text-ink3 uppercase tracking-wider mb-3">Scope</div>
        <h2 className="font-serif text-4xl md:text-5xl leading-tight max-w-3xl mb-12">
          Build / Wrap / Skip — and why each lives where it does.
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          {rows.map(row => {
            const { icon: Icon, tone, border } = meta[row.kind]
            return (
              <div key={row.kind} className={`card border-2 ${border}`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${tone}`}>
                  <Icon size={20} />
                </div>
                <div className="font-serif text-2xl mb-3">{row.label}</div>
                <ul className="space-y-2">
                  {row.items.map(item => (
                    <li key={item} className="text-sm text-ink2 flex items-start gap-2">
                      <CheckCircle2 size={14} className="text-ink3 mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Decisions() {
  const navigate = useNavigate()
  const decisions = [
    {
      n: 1,
      q: 'Do we ship the workspace as opt-in or required?',
      tradeoff: 'Required gets adoption; opt-in gets buy-in. Recommend required for one pilot team, opt-in for the others.'
    },
    {
      n: 2,
      q: 'How do we attribute contribution — by promotion count, edit count, or both?',
      tradeoff: 'Promotion count is intentional but gameable. Edit count is rich but noisy. Recommend promotion-weighted with edit count as tie-breaker.'
    },
    {
      n: 3,
      q: 'Does the dashboard go to TAs first, or directly to faculty?',
      tradeoff: 'TA-first lets us catch false positives before they become accusations. Faculty-first is faster. Recommend TA-first for sprint 1, faculty-first by sprint 3.'
    }
  ]
  return (
    <section id="decisions" className="border-t border-line bg-surface">
      <div className="max-w-6xl mx-auto px-8 py-20">
        <div className="text-xs text-ink3 uppercase tracking-wider mb-3">For the call</div>
        <h2 className="font-serif text-4xl md:text-5xl leading-tight max-w-3xl mb-4">
          Three decisions, then we build.
        </h2>
        <p className="text-ink2 mb-12 max-w-2xl">
          Everything else is implementation detail we can iterate on. These three shape the product.
        </p>

        <div className="space-y-4">
          {decisions.map(d => (
            <div key={d.n} className="card-hero grid md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-1 font-serif text-5xl text-ink3">{d.n}</div>
              <div className="md:col-span-7">
                <div className="font-serif text-2xl leading-snug mb-2">{d.q}</div>
              </div>
              <div className="md:col-span-4 text-sm text-ink2 leading-relaxed">
                {d.tradeoff}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <button onClick={() => navigate('/dashboard')} className="btn-primary">
            See it live <ArrowRight size={16} />
          </button>
          <button onClick={() => navigate('/workspace')} className="btn-ghost">
            Tour the workspace
          </button>
        </div>
      </div>
    </section>
  )
}
