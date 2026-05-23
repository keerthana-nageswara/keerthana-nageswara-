# PM Studio

PM Studio is a React + Vite web app for Duke's EGRMGMT 512 Product Management course. It pairs a faculty dashboard with a student workspace so the professor can see what's actually happening across teams — not just who submitted, but who did the work. It deliberately wraps Canvas, ChatGPT, and Aha! rather than rebuilding them.

## Run

```bash
npm install
npm run dev
```

Open the URL Vite prints (default `http://localhost:5173`).

## Edit the data

All data is plain JSON under `src/data/`. Change a file, save, the app reloads.

| File | Shape |
| --- | --- |
| `teams.json` | `{ team, member, role }` rows |
| `contributions.json` | `{ team, member, deliverable, contribution_pct, submitted_by, due_date, status, last_touch }` rows |
| `activity.json` | `{ [team]: { [member]: number[14] } }` — daily activity counts |
| `insights.json` | Seed insights — most insights are computed from contributions automatically |

The contribution data is seeded so that:
- **Nimbus, Pulse, Quasar, Vega** are balanced
- **Helios** is mildly imbalanced (Marco Diaz low)
- **Orion** is severely imbalanced (Liam O'Connor doing 55–62% of the work)

This is intentional — the dashboard needs to show the full range of patterns.

## Swap to a real API

`src/lib/data.js` is the entire data layer. The only function that touches the JSON files is `loadAll()`. Replace it with a fetch:

```js
export async function loadAll() {
  const [teams, contribs, activity] = await Promise.all([
    fetch('/api/teams').then(r => r.json()),
    fetch('/api/contributions').then(r => r.json()),
    fetch('/api/activity').then(r => r.json())
  ])
  return { teams, contribs, activity, seedInsights: [] }
}
```

Then call sites need to `await loadAll()` and pages need to switch from `useMemo` to `useEffect`/`useState`. The aggregation functions (`summariseTeams`, `findInsights`, etc.) are pure and don't change.

## Routes

| Path | Page | Purpose |
| --- | --- | --- |
| `/` | Pitch | The 7-section pitch artifact for the faculty meeting |
| `/dashboard` | Dashboard | Faculty command center — metrics, insights, heatmap, assignments, teams |
| `/dashboard/team/:teamId` | TeamDetail | Member contributions + activity chart + assignments table |
| `/dashboard/team/:teamId/assignment/:assignmentId` | AssignmentDetail | One assignment, one team — ranked contributors |
| `/dashboard/assignment/:assignmentId` | AssignmentAll | One assignment across all six teams |
| `/workspace` | Workspace | Student workspace mockup — personal scratch + shared team space |

A floating "View as..." toggle in the bottom-right swaps the top-bar identity between Faculty, TA, and Student.

## Design system

Configured in `tailwind.config.js` and `src/index.css`.

**Colors**
- `ink` `#0A0A0A` · `ink2` `#525252` · `ink3` `#A3A3A3`
- `surface` `#FFFFFF` · `canvas` `#FAFAF7` · `line` `#EEEEEC`
- `indigo` `#6366F1` · `pink` `#EC4899`
- `amber` `#F59E0B` · `green` `#00A86B` · `red` `#DC2626`

**Brand gradient**: `linear-gradient(135deg, #6366F1, #EC4899)` — available as `.brand-gradient` (gradient text) and on `.btn-primary`.

**Fonts**: `Inter` (sans, default) and `Instrument Serif` (display) — loaded from Google Fonts in `index.html`.

**Member palette** (`src/lib/colors.js`):
```
[['#001A4F','#1E3A8A'], ['#6366F1','#818CF8'], ['#EC4899','#F472B6'], ['#F59E0B','#FBBF24']]
```

**Spacing**: section padding `py-16` / `py-20`, container `max-w-6xl mx-auto px-8`. Cards: `rounded-2xl`, hero cards: `rounded-3xl`, pills: `rounded-full`.

## Project structure

```
src/
├── main.jsx, App.jsx, index.css
├── data/           JSON inputs
├── lib/            data.js (aggregations) + colors.js
├── components/     TopBar, NavStrip, MetricCard, TeamCard, AssignmentCard,
│                   Heatmap, InsightRow, ContributorRow, ActivityChart, Breadcrumb
└── pages/          Pitch, Dashboard, TeamDetail, AssignmentDetail,
                    AssignmentAll, Workspace
```

## Thresholds

Tune these at the top of `src/lib/data.js`:
- `SILENT_THRESHOLD = 15` — student avg contribution below this is "silent"
- `FLAGGED_THRESHOLD = 45` — top contributor share above this flags the team
- `SEVERE_THRESHOLD = 50` — top contributor share above this marks severe imbalance
