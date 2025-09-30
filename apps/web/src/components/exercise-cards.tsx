interface ExercisePlan {
  id: string
  title: string
  duration: string
  difficulty: "Principiante" | "Intermedio" | "Avanzado"
  exercises: number
  calories: number
}

const exercisePlans: ExercisePlan[] = [
  {
    id: "1",
    title: "Entrenamiento de Fuerza",
    duration: "45 min",
    difficulty: "Intermedio",
    exercises: 8,
    calories: 320,
  },
  {
    id: "2",
    title: "Cardio Intenso",
    duration: "30 min",
    difficulty: "Avanzado",
    exercises: 6,
    calories: 450,
  },
  {
    id: "3",
    title: "Yoga y Flexibilidad",
    duration: "60 min",
    difficulty: "Principiante",
    exercises: 12,
    calories: 180,
  },
  {
    id: "4",
    title: "HIIT Total Body",
    duration: "25 min",
    difficulty: "Avanzado",
    exercises: 10,
    calories: 380,
  },
]

export function ExerciseCards() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-black">Planes Disponibles</h3>
        <button className="text-sm text-gray-600 hover:text-black transition-colors">Ver todos</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {exercisePlans.map((plan) => (
          <div
            key={plan.id}
            className="p-4 border border-gray-200 rounded-lg hover:border-black transition-all cursor-pointer bg-white shadow-sm"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <h4 className="font-semibold text-black text-base leading-tight">{plan.title}</h4>
                <span
                  className={`text-xs px-2 py-1 rounded border ${
                    plan.difficulty === "Principiante"
                      ? "bg-gray-100 border-gray-300 text-gray-700"
                      : plan.difficulty === "Intermedio"
                        ? "bg-gray-200 border-gray-400 text-gray-800"
                        : "bg-black text-white border-black"
                  }`}
                >
                  {plan.difficulty}
                </span>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between text-gray-600">
                  <span>Duración</span>
                  <span className="font-medium text-black">{plan.duration}</span>
                </div>
                <div className="flex items-center justify-between text-gray-600">
                  <span>Ejercicios</span>
                  <span className="font-medium text-black">{plan.exercises}</span>
                </div>
                <div className="flex items-center justify-between text-gray-600">
                  <span>Calorías</span>
                  <span className="font-medium text-black">{plan.calories} kcal</span>
                </div>
              </div>

              <button className="w-full mt-2 py-2 bg-black text-white text-sm font-medium rounded hover:bg-gray-800 transition-colors">
                Iniciar Plan
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
