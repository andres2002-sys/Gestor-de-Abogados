import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const session = req.cookies.get('session')?.value
    if (!session) return NextResponse.json({ error: 'unauthenticated' }, { status: 401 })

    const adminHelpers = await import('../../../../services/admin.server')
    const { auth } = await adminHelpers.initAdmin()
    const decoded = await auth.verifySessionCookie(session, true)
    const myRole = decoded?.role || decoded?.claims?.role || decoded?.customClaims?.role || null
    if (myRole !== 'ADMIN') return NextResponse.json({ error: 'forbidden' }, { status: 403 })

    const body = await req.json()
    const { uid, role } = body || {}
    if (!uid || !role) return NextResponse.json({ error: 'invalid payload' }, { status: 400 })

    await adminHelpers.setUserRole(uid, role)
    return NextResponse.json({ ok: true })
  } catch (err: any) {
    console.error('set-role error', err?.message || err)
    return NextResponse.json({ error: 'server error' }, { status: 500 })
  }
}
