import type React from "react"

type Props = {
  children: React.ReactNode
  title: string
  subtitle?: string
  rightHeader?: React.ReactNode
  imageUrl?: string
}

export default function AuthLayout({
  children,
  title,
  subtitle,
  rightHeader,
  imageUrl = "https://static.vecteezy.com/system/resources/previews/001/822/345/non_2x/a-cartoon-character-set-of-exercise-man-using-dumbbell-and-doing-push-ups-free-vector.jpg",
}: Props) {
  return (
    <div className="min-h-screen flex items-center justify-center py-10 bg-gray-50">
      <div className="relative w-full max-w-5xl bg-white rounded-3xl shadow-xl border overflow-hidden">
        {/* Panel izquierdo con imagen */}
        <div className="hidden md:block absolute inset-y-0 left-0 w-1/2">
          <div
            className="h-full w-full"
            style={{
              backgroundImage: `url('${imageUrl}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          {/* borde blanco interior curvo */}
          <div className="pointer-events-none absolute inset-3 rounded-3xl border border-white/80" />
        </div>

        {/* Panel derecho: formulario */}
        <div className="ml-0 md:ml-[50%]">
          <div className="px-6 sm:px-10 py-10">
            <div className="mb-8">
              <div className="font-extrabold text-xl">
                FIT<span className="text-black">LINE</span>
              </div>
            </div>

            <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
            <p className="text-gray-600 mt-1 text-sm">{subtitle ?? "Bienvenido a FitLine"}</p>

            <div className="mt-8">{children}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
