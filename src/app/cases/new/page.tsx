'use client'

import React, { useState } from 'react'
import { createCase } from '../../../services/cases.service'
import { useRouter } from 'next/navigation'
import { CaseItem, CaseState } from '../../../types/case'

export default function NewCasePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<Partial<CaseItem>>({
    title: '',
    clientId: '',
    state: 'Nuevo'
  })

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.title || !form.clientId) return
    setLoading(true)
    try {
      const res = await createCase(form as CaseItem)
      router.push(`/cases/${res.id}`)
    } catch (error) {
      console.error(error)
      alert('Error al crear el caso')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-6">Nuevo Caso</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Título del Caso</label>
          <input
            type="text"
            required
            className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
            placeholder="Ej: Divorcio Perez vs Perez"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">ID Cliente (Email o Nombre)</label>
          <input
            type="text"
            required
            className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
            value={form.clientId}
            onChange={e => setForm({ ...form, clientId: e.target.value })}
            placeholder="cliente@ejemplo.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Estado Inicial</label>
          <select
            className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
            value={form.state}
            onChange={e => setForm({ ...form, state: e.target.value as CaseState })}
          >
            <option value="Nuevo">Nuevo</option>
            <option value="En progreso">En progreso</option>
            <option value="Pendiente">Pendiente</option>
          </select>
        </div>

        <div className="pt-4 flex gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-4 py-2 border rounded text-slate-600 hover:bg-slate-50"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Creando...' : 'Crear Caso'}
          </button>
        </div>
      </form>
    </div>
  )
}
