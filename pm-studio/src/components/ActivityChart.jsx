import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts'
import { solidFor } from '../lib/colors.js'

export default function ActivityChart({ series, members }) {
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-sm font-medium">Daily activity · 14-day window</div>
          <div className="text-xs text-ink3">Edits, comments, and AI prompts per member</div>
        </div>
      </div>
      <div style={{ width: '100%', height: 280 }}>
        <ResponsiveContainer>
          <LineChart data={series} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid stroke="#EEEEEC" vertical={false} />
            <XAxis dataKey="day" stroke="#A3A3A3" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke="#A3A3A3" fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                background: 'white',
                border: '1px solid #EEEEEC',
                borderRadius: 12,
                fontSize: 12
              }}
            />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            {members.map((m, i) => (
              <Line
                key={m}
                type="monotone"
                dataKey={m}
                stroke={solidFor(i)}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
