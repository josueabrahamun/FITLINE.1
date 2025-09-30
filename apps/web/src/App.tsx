// App.tsx
import React from "react";
import { Link, useLocation } from "react-router-dom";
import AppRouter from "./router/AppRouter";
import "./styles.css";

export default function App() {
  const location = useLocation();

  
  const hideHeader = location.pathname === "/login" || location.pathname === "/register";

  return (
    <div className="min-h-screen">
      {!hideHeader && (
        <header className="bg-white border-b">
          <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link to="/home" className="font-bold text-xl">FitLife</Link>
            <nav className="flex items-center gap-4 text-sm">
              <Link to="/home">Home</Link>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/login" className="px-3 py-1.5 rounded bg-gray-900 text-white">
                Cerrar Sesión
              </Link>
            </nav>
          </div>
        </header>
      )}
      <main className="max-w-5xl mx-auto p-4">
        <AppRouter />
      </main>
    </div>
  );
}
