import { WeeklyProgressChart } from "../components/weekly-progress-chart"
import { ExerciseCards } from "../components/exercise-cards"

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-black">Dashboard de Ejercicios</h1>
            <p className="text-gray-600 mt-1">Monitorea tu progreso y elige tu próximo entrenamiento</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-600">Última actividad</div>
            <div className="text-base font-semibold text-black">Hoy, 14:30</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <WeeklyProgressChart />
          </div>

          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-black mb-4">Resumen Mensual</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Total entrenamientos</span>
                  <span className="text-lg font-bold text-black">24</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Tiempo total</span>
                  <span className="text-lg font-bold text-black">18h 30m</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Calorías quemadas</span>
                  <span className="text-lg font-bold text-black">7,850</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Racha actual</span>
                  <span className="text-lg font-bold text-black">5 días</span>
                </div>
              </div>
            </div>

            <div className="bg-black text-white rounded-lg p-6">
              <h3 className="font-semibold mb-2">¡Sigue así!</h3>
              <p className="text-sm text-gray-300">Estás a solo 90 minutos de alcanzar tu meta semanal</p>
              <button className="w-full mt-4 py-2 bg-white text-black text-sm font-medium rounded hover:bg-gray-100 transition-colors">
                Ver recomendaciones
              </button>
            </div>
          </div>
        </div>

        <ExerciseCards />
      </div>
    </div>
  )
}
