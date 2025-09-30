
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const weeklyData = [
  { day: "Lun", minutes: 45, completed: true },
  { day: "Mar", minutes: 30, completed: true },
  { day: "Mié", minutes: 60, completed: true },
  { day: "Jue", minutes: 25, completed: true },
  { day: "Vie", minutes: 50, completed: true },
  { day: "Sáb", minutes: 0, completed: false },
  { day: "Dom", minutes: 0, completed: false },
]

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 p-3 rounded shadow-lg">
        <p className="text-sm font-semibold text-black">{payload[0].payload.day}</p>
        <p className="text-sm text-gray-600">{payload[0].value} minutos</p>
      </div>
    )
  }
  return null
}

export function WeeklyProgressChart() {
  const totalMinutes = weeklyData.reduce((acc, day) => acc + day.minutes, 0)
  const completedDays = weeklyData.filter((day) => day.completed).length
  const weekGoal = 300 // minutos por semana
  const progressPercentage = Math.round((totalMinutes / weekGoal) * 100)

  return (
    <div className="p-6 border border-gray-200 rounded-lg bg-white shadow-sm">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-black">Progreso Semanal</h3>
            <p className="text-sm text-gray-600 mt-1">{completedDays} de 7 días completados</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-black">{totalMinutes}</div>
            <div className="text-sm text-gray-600">minutos</div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Meta semanal</span>
            <span className="font-semibold text-black">{progressPercentage}%</span>
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-black transition-all duration-500"
              style={{ width: `${Math.min(progressPercentage, 100)}%` }}
            />
          </div>
        </div>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#6b7280", fontSize: 12 }} />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#6b7280", fontSize: 12 }}
                ticks={[0, 20, 40, 60, 80]}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "#f3f4f6" }} />
              <Bar dataKey="minutes" fill="#000000" radius={[4, 4, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
          <div className="text-center">
            <div className="text-2xl font-bold text-black">{completedDays}</div>
            <div className="text-xs text-gray-600 mt-1">Días activos</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-black">{Math.round(totalMinutes / (completedDays || 1))}</div>
            <div className="text-xs text-gray-600 mt-1">Promedio/día</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-black">1,420</div>
            <div className="text-xs text-gray-600 mt-1">Calorías</div>
          </div>
        </div>
      </div>
    </div>
  )
}
