import { NextResponse } from 'next/server'

export async function POST() {
  // Clear the session cookie
  const res = NextResponse.json({ ok: true })
  res.cookies.set('session', '', { httpOnly: true, path: '/', maxAge: 0 })
  return res
}
