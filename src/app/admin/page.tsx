'use client'
import React, { useEffect, useState } from 'react'

export default function AdminPage(){
  const [me, setMe] = useState<{uid?: string, role?: string} | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ;(async () => {
      try {
        const res = await fetch('/api/admin/me')
        if (!res.ok) throw new Error('not authorized')
        const data = await res.json()
        setMe({ uid: data.uid, role: data.role })
      } catch (err) {
        setMe(null)
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  if (loading) return <div>Checking admin access…</div>
  if (!me) return <div className="p-6 bg-white rounded shadow">No autorizado — inicia sesión con un administrador para acceder.</div>

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Admin dashboard</h1>
      <div className="p-4 bg-white rounded shadow">UID: {me.uid} — Role: {me.role}</div>
      <div className="p-4 bg-white rounded shadow">
        <a className="px-3 py-2 rounded bg-indigo-600 text-white" href="/admin/invite">Crear Invitación</a>
      </div>
    </div>
  )
}
