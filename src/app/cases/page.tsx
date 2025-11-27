'use client'

import React, { useEffect, useState } from 'react'
import { listCases } from '../../services/cases.service'
import Link from 'next/link'
import { CaseItem } from '../../types/case'

export default function CasesPage() {
  const [cases, setCases] = useState<CaseItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadCases()
  }, [])

  async function loadCases() {
    try {
      const data = await listCases()
      setCases(data as CaseItem[])
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="p-6">Cargando casos...</div>

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Gestión de Casos</h1>
        <Link href="/cases/new" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
          + Nuevo Caso
        </Link>
      </div>

      <div className="grid gap-4">
        {cases.map((c) => (
          <Link key={c.id} href={`/cases/${c.id}`} className="block p-4 bg-white rounded shadow hover:shadow-md transition border border-transparent hover:border-blue-100">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-lg">{c.title || 'Caso sin título'}</h3>
                <p className="text-sm text-slate-500">Cliente ID: {c.clientId || 'N/A'}</p>
              </div>
              <span className={`px-2 py-1 rounded text-xs font-medium ${c.state === 'Completado' ? 'bg-green-100 text-green-800' :
                  c.state === 'En progreso' ? 'bg-yellow-100 text-yellow-800' :
                    c.state === 'Nuevo' ? 'bg-blue-100 text-blue-800' :
                      'bg-slate-100 text-slate-800'
                }`}>
                {c.state || 'Nuevo'}
              </span>
            </div>
            <div className="mt-3">
              {/* Simplified bus for list view */}
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full ${c.state === 'Completado' ? 'bg-green-500' : 'bg-blue-500'}`}
                  style={{ width: c.state === 'Completado' ? '100%' : c.state === 'En progreso' ? '50%' : '10%' }}
                ></div>
              </div>
            </div>
          </Link>
        ))}
        {cases.length === 0 && (
          <div className="text-center py-10 bg-white rounded shadow-sm">
            <p className="text-slate-500 mb-4">No hay casos registrados.</p>
            <Link href="/cases/new" className="text-blue-600 hover:underline">Crear el primer caso</Link>
          </div>
        )}
      </div>
    </div>
  )
}
