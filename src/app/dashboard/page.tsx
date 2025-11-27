import React, { useContext } from 'react'
import { LanguageContext } from '../../context/LanguageProvider'

export default function DashboardPage(){
  const { lang } = useContext(LanguageContext as any)
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div className="md:col-span-3 space-y-4">
        <div className="p-4 bg-white rounded shadow">{lang === 'es' ? 'Bienvenido al dashboard' : 'Welcome to the dashboard'}</div>
        <div className="p-4 bg-white rounded shadow">Resumen de casos / Widgets</div>
      </div>
      <aside className="p-4 bg-white rounded shadow">Right side / tips</aside>
    </div>
  )
}
