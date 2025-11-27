import { NextRequest, NextResponse } from 'next/server'

// Creates a secure HTTP-only session cookie using Firebase Admin SDK.
// Request body: { idToken: string }

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { idToken } = body || {}
    if (!idToken) return NextResponse.json({ error: 'idToken required' }, { status: 400 })

    const { initAdmin } = await import('../../../../services/admin.server')
    const { auth } = await initAdmin()

    // Create session cookie for 5 days
    const expiresIn = 5 * 24 * 60 * 60 * 1000
    const sessionCookie = await auth.createSessionCookie(idToken, { expiresIn })

    const res = NextResponse.json({ ok: true })
    // Set cookie (httpOnly, secure in production). Use sameSite=strict
    res.cookies.set('session', sessionCookie, {
      httpOnly: true,
      maxAge: expiresIn / 1000,
      path: '/',
      sameSite: 'strict',
      secure: process.env.NODE_ENV === 'production',
    })

    return res
  } catch (err: any) {
    console.error('session create error', err)
    return NextResponse.json({ error: err?.message || 'server error' }, { status: 500 })
  }
}
