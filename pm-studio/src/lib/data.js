import teamsData from '../data/teams.json'
import contribsData from '../data/contributions.json'
import activityData from '../data/activity.json'
import insightsData from '../data/insights.json'

export const SILENT_THRESHOLD = 15
export const FLAGGED_THRESHOLD = 45
export const SEVERE_THRESHOLD = 50

export function loadAll() {
  return {
    teams: teamsData,
    contribs: contribsData,
    activity: activityData,
    seedInsights: insightsData
  }
}

export function assignmentId(name) {
  return encodeURIComponent(name)
}

export function decodeAssignmentId(id) {
  return decodeURIComponent(id)
}

function uniq(arr) {
  return Array.from(new Set(arr))
}

export function listTeams(data) {
  return uniq(data.teams.map(t => t.team))
}

export function listAssignments(data) {
  return uniq(data.contribs.map(c => c.deliverable))
}

export function teamMembers(data, team) {
  return data.teams.filter(t => t.team === team)
}

export function memberAvg(data, team, member) {
  const rows = data.contribs.filter(c => c.team === team && c.member === member)
  if (!rows.length) return 0
  const total = rows.reduce((sum, r) => sum + r.contribution_pct, 0)
  return Math.round(total / rows.length)
}

export function summariseTeams(data) {
  const teams = listTeams(data)
  return teams.map(team => {
    const members = teamMembers(data, team).map(m => ({
      ...m,
      normPct: memberAvg(data, team, m.member)
    }))
    const top = Math.max(...members.map(m => m.normPct))
    const bottom = Math.min(...members.map(m => m.normPct))
    const gap = top - bottom
    const severe = top >= SEVERE_THRESHOLD
    const flagged = top >= FLAGGED_THRESHOLD
    let note = 'Balanced contribution across the team.'
    if (severe) {
      const lead = members.find(m => m.normPct === top)
      note = `${lead.member.split(' ')[0]} is carrying ${top}% of the work.`
    } else if (flagged) {
      const lead = members.find(m => m.normPct === top)
      note = `${lead.member.split(' ')[0]} is leading at ${top}%.`
    } else if (bottom < SILENT_THRESHOLD) {
      const quiet = members.find(m => m.normPct === bottom)
      note = `${quiet.member.split(' ')[0]} averaging only ${bottom}%.`
    }
    return { team, members, flagged, severe, note, gap, top, bottom }
  })
}

export function summariseAssignments(data) {
  const names = listAssignments(data)
  const teams = listTeams(data)
  return names.map(name => {
    const rows = data.contribs.filter(c => c.deliverable === name)
    const due_date = rows[0]?.due_date || ''
    let flaggedTeams = 0
    let severeTeams = 0
    let balancedTeams = 0
    let late = 0
    teams.forEach(team => {
      const teamRows = rows.filter(r => r.team === team)
      if (!teamRows.length) return
      const top = Math.max(...teamRows.map(r => r.contribution_pct))
      if (top >= SEVERE_THRESHOLD) severeTeams++
      else if (top >= FLAGGED_THRESHOLD) flaggedTeams++
      else balancedTeams++
      if (teamRows.some(r => r.status === 'Late')) late++
    })
    return {
      name,
      due_date,
      teamCount: teams.length,
      flaggedTeams,
      severeTeams,
      balancedTeams,
      late
    }
  })
}

export function findSilentStudents(data, threshold = SILENT_THRESHOLD) {
  return data.teams
    .map(m => ({
      team: m.team,
      member: m.member,
      role: m.role,
      avgPct: memberAvg(data, m.team, m.member)
    }))
    .filter(m => m.avgPct < threshold)
    .sort((a, b) => a.avgPct - b.avgPct)
}

export function findInsights(data) {
  const insights = []
  const teamSummaries = summariseTeams(data)

  teamSummaries
    .filter(t => t.severe)
    .forEach(t => {
      const lead = t.members.find(m => m.normPct === t.top)
      insights.push({
        severity: 'red',
        headline: `${t.team}: ${lead.member} doing ${t.top}% of the work`,
        detail: 'Severe contribution imbalance across all deliverables this sprint.',
        route: `/dashboard/team/${t.team}`
      })
    })

  const silents = findSilentStudents(data)
  silents.forEach(s => {
    insights.push({
      severity: 'amber',
      headline: `${s.team}: ${s.member} averaging ${s.avgPct}% contribution`,
      detail: 'Activity has been low across recent deliverables.',
      route: `/dashboard/team/${s.team}`
    })
  })

  const assignmentSummaries = summariseAssignments(data)
  assignmentSummaries
    .filter(a => a.late > 0)
    .forEach(a => {
      insights.push({
        severity: 'amber',
        headline: `${a.name}: ${a.late} team${a.late === 1 ? '' : 's'} submitted late`,
        detail: `Due ${a.due_date}. Drill in to see which teams.`,
        route: `/dashboard/assignment/${assignmentId(a.name)}`
      })
    })

  const balanced = teamSummaries
    .filter(t => !t.flagged && !t.severe)
    .sort((a, b) => a.gap - b.gap)[0]
  if (balanced) {
    insights.push({
      severity: 'green',
      headline: `${balanced.team}: most balanced team this sprint`,
      detail: `Top to bottom spread of only ${balanced.gap} points across all deliverables.`,
      route: `/dashboard/team/${balanced.team}`
    })
  }

  return insights
}

export function teamActivity(data, team) {
  const byMember = data.activity[team] || {}
  const days = Array.from({ length: 14 }, (_, i) => `Day ${i + 1}`)
  const series = days.map((day, i) => {
    const row = { day }
    Object.keys(byMember).forEach(member => {
      row[member] = byMember[member][i] ?? 0
    })
    return row
  })
  return { days, series, byMember }
}

export function assignmentForTeam(data, team, deliverable) {
  return data.contribs
    .filter(c => c.team === team && c.deliverable === deliverable)
    .sort((a, b) => b.contribution_pct - a.contribution_pct)
}

export function teamAssignments(data, team) {
  const names = listAssignments(data)
  return names.map(name => {
    const rows = data.contribs.filter(c => c.team === team && c.deliverable === name)
    const top = rows.length ? Math.max(...rows.map(r => r.contribution_pct)) : 0
    const submitter = rows.find(r => r.submitted_by)?.member || '—'
    const status = rows[0]?.status || ''
    const due_date = rows[0]?.due_date || ''
    let flag = 'balanced'
    if (top >= SEVERE_THRESHOLD) flag = 'severe'
    else if (top >= FLAGGED_THRESHOLD) flag = 'flagged'
    return { name, top, submitter, status, due_date, flag }
  })
}

export function totalsForDashboard(data) {
  const teamSummaries = summariseTeams(data)
  const active = teamSummaries.length
  const flagged = teamSummaries.filter(t => t.flagged || t.severe).length
  const onTrack = active - flagged
  const silent = findSilentStudents(data).length
  const late = data.contribs.filter(c => c.status === 'Late').length
  return { active, onTrack, flagged, silent, late }
}
