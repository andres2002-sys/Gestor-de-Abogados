import React, { useContext } from 'react'
import { ThemeContext } from '../context/ThemeProvider'

export default function ThemeToggle() {
  const ctx = useContext(ThemeContext as any)
  const theme = ctx?.theme || 'light'
  const toggle = ctx?.toggle || (() => {})

  return (
    <button onClick={toggle} className="px-3 py-1 border rounded-md text-sm">
      {theme === 'dark' ? '🌙' : '☀️'}
    </button>
  )
}
