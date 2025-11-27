import React from 'react'

export default function Sidebar(){
  return (
    <aside className="w-64 p-4 border-r hidden lg:block bg-white h-full">
      <div className="text-sm text-slate-700 font-semibold mb-4">Navegación</div>
      <nav className="flex flex-col gap-2 text-sm">
        <a href="/dashboard" className="px-2 py-1 rounded hover:bg-slate-50">Dashboard</a>
        <a href="/cases" className="px-2 py-1 rounded hover:bg-slate-50">Casos</a>
        <a href="/documents" className="px-2 py-1 rounded hover:bg-slate-50">Documentos</a>
        <a href="/calendar" className="px-2 py-1 rounded hover:bg-slate-50">Agenda</a>
        <a href="/settings" className="px-2 py-1 rounded hover:bg-slate-50">Settings</a>
      </nav>
    </aside>
  )
}
