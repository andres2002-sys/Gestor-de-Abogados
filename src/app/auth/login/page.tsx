'use client'

import React from 'react'
import { useAuth } from '@/context/AuthContext'

export default function LoginPage() {
  const { signInWithGoogle, loading, user } = useAuth()

  if (loading) return <div className="p-10 text-center">Cargando...</div>
  if (user) {
    return (
      <div className="p-10 text-center">
        <p className="mb-4">Ya has iniciado sesión como {user.email}</p>
        <a href="/dashboard" className="text-blue-600 underline">Ir al Dashboard</a>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md text-center">
        <h1 className="text-2xl font-bold mb-6">Acceso a Abogados App</h1>
        <p className="text-slate-600 mb-8">Gestión integral para tu despacho</p>

        <button
          onClick={signInWithGoogle}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z" />
          </svg>
          Iniciar sesión con Google
        </button>
      </div>
    </div>
  )
}
