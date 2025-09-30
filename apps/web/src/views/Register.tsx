import type React from "react"

import { useState } from "react"
import Link from "next/link"
import AuthLayout from "../components/AuthLayout"

export default function Register() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [showPwd, setShowPwd] = useState(false)
  const [error, setError] = useState("")

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    if (password !== confirm) {
      setError("Las contraseñas no coinciden")
      return
    }
    try {
      // Lógica real de registro
      console.log({ email, password })
      // navegación al dashboard si todo OK
    } catch (err: any) {
      setError(err?.message || "Error al registrarte")
    }
  }

  return (
    <AuthLayout title="Crear Cuenta" subtitle="Únete a FitLine hoy">
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Correo electrónico</label>
          <input
            className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-black"
            type="email"
            placeholder="tu@fitline.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Contraseña</label>
          <input
            className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-black"
            type={showPwd ? "text" : "password"}
            placeholder="******"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="new-password"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-sm font-medium">Confirmar contraseña</label>
            <button
              type="button"
              className="text-xs text-gray-600 hover:underline"
              onClick={() => setShowPwd((s) => !s)}
            >
              {showPwd ? "Ocultar" : "Mostrar"}
            </button>
          </div>
          <input
            className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-black"
            type={showPwd ? "text" : "password"}
            placeholder="******"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
            autoComplete="new-password"
          />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          className="w-full mt-2 rounded-full bg-black text-white py-2.5 font-semibold hover:bg-gray-800 transition"
        >
          Crear cuenta
        </button>

        <p className="text-center text-sm text-gray-600 mt-3">
          ¿Ya tienes cuenta?{" "}
          <Link href="/login" className="text-black font-medium hover:underline">
            Inicia sesión
          </Link>
        </p>
      </form>
    </AuthLayout>
  )
}
