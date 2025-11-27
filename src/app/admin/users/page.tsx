'use client'
import React, { useEffect, useState } from 'react'

export default function AdminUsersPage(){
  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    ;(async () => {
      try {
        const res = await fetch('/api/admin/users')
        if (!res.ok) throw new Error('not authorized')
        const data = await res.json()
        setUsers(data.users || [])
      } catch (err: any) {
        setError(err?.message || 'error')
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  async function changeRole(uid: string, nextRole: string){
    try {
      await fetch('/api/admin/set-role', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ uid, role: nextRole }) })
      setUsers(prev => prev.map(u => u.uid === uid ? { ...u, role: nextRole } : u))
    } catch (err) {
      console.error(err)
    }
  }

  if (loading) return <div>loading…</div>
  if (error) return <div className="text-red-600">{error}</div>

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Admin — Usuarios</h1>
      <div className="bg-white rounded shadow p-4">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-slate-500 border-b">
              <th className="py-2">Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.uid} className="border-b last:border-b-0">
                <td className="py-2">{u.email}</td>
                <td>{u.role || 'NONE'}</td>
                <td>
                  <div className="flex gap-2">
                    <button onClick={() => changeRole(u.uid, 'ADMIN')} className="px-2 py-1 rounded bg-indigo-600 text-white text-xs">Make Admin</button>
                    <button onClick={() => changeRole(u.uid, 'LAWYER')} className="px-2 py-1 rounded bg-slate-100 text-xs">Lawyer</button>
                    <button onClick={() => changeRole(u.uid, 'ASSISTANT')} className="px-2 py-1 rounded bg-slate-100 text-xs">Assistant</button>
                    <button onClick={() => changeRole(u.uid, 'CLIENT')} className="px-2 py-1 rounded bg-slate-100 text-xs">Client</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
