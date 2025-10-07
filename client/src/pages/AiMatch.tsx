import { ResponsiveContainer, RadialBarChart, RadialBar, Legend } from 'recharts'

const data = [{ name: 'Compatibility', value: 78, fill: '#34d399' }]

export default function AiMatch(){
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="rounded-2xl p-6 bg-white/70 dark:bg-slate-900/60 border border-black/5 dark:border-white/5">
        <h2 className="text-xl font-semibold">Compatibility Score</h2>
        <div className="h-72">
          <ResponsiveContainer>
            <RadialBarChart innerRadius="70%" outerRadius="100%" data={data} startAngle={90} endAngle={-270}>
              <RadialBar background dataKey="value" cornerRadius={8} />
              <Legend />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="rounded-2xl p-6 bg-white/70 dark:bg-slate-900/60 border border-black/5 dark:border-white/5">
        <h2 className="text-xl font-semibold">Travel Habits</h2>
        <ul className="mt-3 space-y-2 text-slate-600 dark:text-slate-300">
          <li>Early planner vs. spontaneous</li>
          <li>Budget vs. premium</li>
          <li>Adventure vs. relax</li>
        </ul>
      </div>
    </div>
  )
}
