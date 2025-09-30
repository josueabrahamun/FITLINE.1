

import type React from "react"
import { useState, useEffect } from "react"
import ExercisePlan from "../components/ExercisePlan"
import AddPlanForm from "../components/AddPlanForm"
import { Toaster, toast } from "react-hot-toast"
import { Dumbbell, Target, TrendingUp, Activity } from "lucide-react"

const Home: React.FC = () => {
  const [plans, setPlans] = useState<{ name: string; duration: string; exercises: string[] }[]>([])

  const handleAddPlan = (plan: {
    name: string
    duration: string
    exercises: string[]
  }) => {
    setPlans([...plans, plan])
  }

  useEffect(() => {
    const notifications = [
      {
        message: "Recordatorio: ¡Es hora de entrenar!",
        icon: <Dumbbell className="w-5 h-5" />,
        style: { background: "#000", color: "#fff" },
      },
      {
        message: "¡Sigue así! Mantén tu racha activa",
        icon: <TrendingUp className="w-5 h-5" />,
        style: { background: "#fff", color: "#000", border: "1px solid #e5e7eb" },
      },
      {
        message: "Meta semanal: 3 de 5 entrenamientos completados",
        icon: <Target className="w-5 h-5" />,
        style: { background: "#000", color: "#fff" },
      },
      {
        message: "¡Excelente progreso! Sigue entrenando",
        icon: <Activity className="w-5 h-5" />,
        style: { background: "#fff", color: "#000", border: "1px solid #e5e7eb" },
      },
    ]

    let currentIndex = 0

    const interval = setInterval(() => {
      const notification = notifications[currentIndex]
      toast(notification.message, {
        icon: notification.icon,
        duration: 4000,
        style: notification.style,
      })
      currentIndex = (currentIndex + 1) % notifications.length
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <Toaster position="top-right" />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Columna izquierda: Formulario */}
          <div className="lg:col-span-2">
            <div className="sticky top-24">
              <AddPlanForm onAddPlan={handleAddPlan} />
            </div>
          </div>

          {/* Columna derecha: Lista de planes */}
          <div className="lg:col-span-3">
            <div className="mb-4">
              <h2 className="text-lg font-bold text-black">Planes de Entrenamiento</h2>
              <p className="text-sm text-gray-500 mt-1">
                {plans.length} {plans.length === 1 ? "plan creado" : "planes creados"}
              </p>
            </div>

            {plans.length > 0 ? (
              <div className="space-y-4">
                {plans.map((plan, idx) => (
                  <ExercisePlan key={idx} plan={plan} />
                ))}
              </div>
            ) : (
              <div className="border-2 border-dashed border-gray-200 rounded-lg p-12 text-center">
                <div className="max-w-sm mx-auto">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                      />
                    </svg>
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-1">Sin planes aún</h3>
                  <p className="text-sm text-gray-500">Crea tu primer plan de entrenamiento usando el formulario</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
