import React from 'react'
import ThemeToggle from './ThemeToggle'
import LanguageSwitcher from './LanguageSwitcher'
import { useAuth } from '@/context/AuthContext'

export default function Navbar() {
  const { user, signOut } = useAuth()
  return (
    <nav className="w-full flex items-center justify-between py-3">
      <div className="flex items-center gap-3">
        <div className="h-8 w-8 bg-slate-800 rounded-md" />
        <div className="text-lg font-semibold">Despacho</div>
      </div>
      <div className="flex items-center gap-4">
        <LanguageSwitcher />
        <ThemeToggle />
        {user ? (
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-700 hidden md:inline">{user.email}</span>
            <button onClick={signOut} className="text-sm text-red-600 hover:underline">
              Salir
            </button>
          </div>
        ) : (
          <a href="/auth/login" className="text-sm text-blue-600 hover:underline">
            Login
          </a>
        )}
      </div>
    </nav>
  )
}
