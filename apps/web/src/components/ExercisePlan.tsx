import type React from "react"

interface ExercisePlanProps {
  plan: {
    name: string
    duration: string
    exercises: string[]
  }
}

const ExercisePlan: React.FC<ExercisePlanProps> = ({ plan }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5 hover:border-gray-300 transition-all">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-base font-bold text-black">{plan.name}</h3>
          <p className="text-xs text-gray-500 mt-0.5">{plan.duration}</p>
        </div>
        <span className="text-xs font-semibold text-gray-400 bg-gray-50 px-2 py-1 rounded">
          {plan.exercises.length} ejercicios
        </span>
      </div>

      <div className="space-y-2">
        {plan.exercises.map((exercise, idx) => (
          <div key={idx} className="flex items-center gap-2 text-sm text-gray-700">
            <div className="w-1.5 h-1.5 bg-black rounded-full flex-shrink-0" />
            <span>{exercise}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ExercisePlan
