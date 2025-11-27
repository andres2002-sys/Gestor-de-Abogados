'use client'
import React, { useState } from 'react'
import { register } from '../../../services/auth.service'

export default function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('CLIENT')
  const [inviteToken, setInviteToken] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [creating, setCreating] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setCreating(true)
    try {
      const cred = await register(email, password)

      // If user used an invite token, call server to redeem and set custom claims
      if (inviteToken && cred?.user?.uid) {
        await fetch('/api/admin/redeem', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ token: inviteToken, uid: cred.user.uid })
        })
      }

      // Create session cookie so user is logged in (server-side session)
      const token = await cred.user.getIdToken()
      await fetch('/api/auth/session', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ idToken: token }) })

      // redirect to dashboard
      window.location.href = '/'
    } catch (err: any) {
      setError(err?.message || 'Error creating user')
    } finally {
      setCreating(false)
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow">
      <h1 className="text-2xl font-semibold mb-4">Crear cuenta</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input required type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full px-3 py-2 border rounded" />
        <input required type="password" placeholder="Contraseña" value={password} onChange={e=>setPassword(e.target.value)} className="w-full px-3 py-2 border rounded" />
        <select value={role} onChange={e=>setRole(e.target.value)} className="w-full px-3 py-2 border rounded">
          <option value="CLIENT">Client</option>
          <option value="LAWYER">Lawyer</option>
          <option value="ASSISTANT">Assistant</option>
        </select>
        <input value={inviteToken} onChange={e=>setInviteToken(e.target.value)} placeholder="Invite token (si tienes)" className="w-full px-3 py-2 border rounded" />
        {error && <div className="text-sm text-red-600">{error}</div>}
        <div className="flex items-center justify-between">
          <button type="submit" disabled={creating} className="px-4 py-2 bg-indigo-600 text-white rounded">{creating ? 'Creando...' : 'Crear cuenta'}</button>
          <a href="/auth/login" className="text-sm text-indigo-600">¿Ya tienes cuenta?</a>
        </div>
      </form>
    </div>
  )
}
