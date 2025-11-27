'use client'

import React, { useEffect, useState } from 'react'
import { getCase, updateCase } from '../../../services/cases.service'
import { CaseItem, CaseState } from '../../../types/case'
import ProcessStateBus from '../../../components/ProcessStateBus'
import { useRouter } from 'next/navigation'

export default function CaseDetailPage({ params }: { params: { id: string } }) {
  const [caseItem, setCaseItem] = useState<CaseItem | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    loadCase()
  }, [params.id])

  async function loadCase() {
    try {
      const data = await getCase(params.id)
      if (data) setCaseItem(data as CaseItem)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  async function handleStateChange(newState: CaseState) {
    if (!caseItem) return
    try {
      await updateCase(caseItem.id!, { state: newState })
      setCaseItem({ ...caseItem, state: newState })
    } catch (error) {
      console.error(error)
      alert('Error al actualizar estado')
    }
  }

  if (loading) return <div className="p-6">Cargando caso...</div>
  if (!caseItem) return <div className="p-6">Caso no encontrado</div>

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{caseItem.title}</h1>
          <p className="text-slate-500">Cliente: {caseItem.clientId}</p>
        </div>
        <button onClick={() => router.back()} className="text-slate-600 hover:underline">
          &larr; Volver
        </button>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-semibold mb-4">Estado del Proceso</h2>
        <ProcessStateBus
          currentState={caseItem.state}
          onStateChange={handleStateChange}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-4">Detalles</h2>
          <div className="space-y-2">
            <p><span className="font-medium">ID:</span> {caseItem.id}</p>
            <p><span className="font-medium">Creado:</span> {caseItem.createdAt ? new Date(caseItem.createdAt).toLocaleDateString() : '-'}</p>
            <p><span className="font-medium">Abogado:</span> {caseItem.lawyerId || 'Sin asignar'}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-4">Documentos</h2>
          <p className="text-slate-500 text-sm mb-4">Gestión de documentos próximamente...</p>
          {/* TODO: Implement document upload list */}
        </div>
      </div>
    </div>
  )
}
