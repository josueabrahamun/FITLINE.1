"use client"

import type React from "react"
import { useState } from "react"
import toast from "react-hot-toast"

interface AddPlanFormProps {
  onAddPlan: (plan: { name: string; duration: string; exercises: string[] }) => void
}

const AddPlanForm: React.FC<AddPlanFormProps> = ({ onAddPlan }) => {
  const [name, setName] = useState("")
  const [duration, setDuration] = useState("")
  const [exercises, setExercises] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!name || !duration || !exercises) {
      toast.error("Completa todos los campos", {
        style: {
          background: "#fff",
          color: "#000",
          border: "1px solid #e5e7eb",
        },
      })
      return
    }

    const newPlan = {
      name,
      duration,
      exercises: exercises.split(",").map((e) => e.trim()),
    }

    onAddPlan(newPlan)

    toast.success(`Plan guardado`, {
      duration: 3000,
      style: {
        background: "#000",
        color: "#fff",
      },
    })

    setName("")
    setDuration("")
    setExercises("")
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <h2 className="text-lg font-bold text-black mb-1">Nuevo Plan</h2>
      <p className="text-sm text-gray-500 mb-6">Crea un plan personalizado</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">Nombre</label>
          <input
            type="text"
            placeholder="Ej: Fuerza Superior"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2.5 text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">Duración</label>
          <input
            type="text"
            placeholder="Ej: 4 semanas"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="w-full px-3 py-2.5 text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">Ejercicios</label>
          <textarea
            placeholder="Press banca, Dominadas, Fondos..."
            value={exercises}
            onChange={(e) => setExercises(e.target.value)}
            rows={4}
            className="w-full px-3 py-2.5 text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-colors resize-none"
          />
          <p className="text-xs text-gray-500 mt-1.5">Separa cada ejercicio con coma</p>
        </div>

        <button
          type="submit"
          className="w-full bg-black text-white text-sm font-semibold py-3 rounded-md hover:bg-gray-800 transition-colors active:scale-[0.98]"
        >
          Guardar Plan
        </button>
      </form>
    </div>
  )
}

export default AddPlanForm
