import { NextRequest, NextResponse } from 'next/server'

// This endpoint uses Firebase Admin to create an invite document. It requires
// that the request carries a valid server session cookie named `session` and
// that the session belongs to a user with role 'ADMIN'.

export async function POST(req: NextRequest) {
  try {
    // verify session cookie
    const session = req.cookies.get('session')?.value
    if (!session) return NextResponse.json({ error: 'unauthenticated' }, { status: 401 })

    const adminHelpers = await import('../../../../services/admin.server')
    const { auth } = await adminHelpers.initAdmin()
    const decoded = await auth.verifySessionCookie(session, true)
    const role = decoded?.role || decoded?.claims?.role || decoded?.customClaims?.role || null
    if (role !== 'ADMIN') return NextResponse.json({ error: 'forbidden' }, { status: 403 })

    const body = await req.json()
    const { email, role: inviteRole } = body || {}
    if (!email || !inviteRole) return NextResponse.json({ error: 'invalid payload' }, { status: 400 })

    const res = await adminHelpers.createInvite(email, inviteRole)
    return NextResponse.json({ ok: true, invite: res })
  } catch (err: any) {
    console.error('invite error', err?.message || err)
    return NextResponse.json({ error: err?.message || 'server error' }, { status: 500 })
  }
}
