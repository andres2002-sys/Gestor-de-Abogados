'use client'
import React, { useState, useEffect } from 'react'

export default function AdminInvitePage() {
  const [authorized, setAuthorized] = useState<boolean | null>(null)
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('CLIENT')
  const [message, setMessage] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleInvite(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setMessage(null)
    try {
      const res = await fetch('/api/admin/invite', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, role })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || 'unknown')
      setMessage(`Invite created — token: ${data.invite.token} (id: ${data.invite.id})`)
    } catch (err: any) {
      setMessage('Error: ' + (err?.message || String(err)))
    } finally {
      setLoading(false)
    }
  }

  // Check if user is authorized (admin)
  useEffect(() => {
    ; (async () => {
      try {
        const res = await fetch('/api/admin/me')
        if (!res.ok) throw new Error('not authorized')
        setAuthorized(true)
      } catch (err) {
        setAuthorized(false)
      }
    })()
  }, [])

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="font-semibold text-lg mb-3">Invitar usuario</h2>
      <form onSubmit={handleInvite} className="space-y-3">
        <input type="email" required placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="w-full p-2 border rounded" />
        <select value={role} onChange={e => setRole(e.target.value)} className="w-full p-2 border rounded">
          <option value="CLIENT">Cliente</option>
          <option value="LAWYER">Abogado</option>
          <option value="ASSISTANT">Asistente</option>
          <option value="ADMIN">Administrador</option>
        </select>
        <div className="flex justify-end">
          <button type="submit" disabled={loading} className="px-3 py-1 bg-indigo-600 text-white rounded">{loading ? 'Enviando...' : 'Crear invitación'}</button>
        </div>
      </form>
      {message && <div className="mt-4 text-sm text-slate-700">{message}</div>}
      {authorized === false && <div className="mt-4 text-sm text-red-600">No estás autorizado para crear invitaciones.</div>}
    </div>
  )
}
