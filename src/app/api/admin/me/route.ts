import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  try {
    const session = req.cookies.get('session')?.value
    if (!session) return NextResponse.json({ error: 'unauthenticated' }, { status: 401 })

    const adminHelpers = await import('../../../../services/admin.server')
    const { auth } = await adminHelpers.initAdmin()

    // verify session cookie (allow revoked=false to enforce active sessions)
    const decoded = await auth.verifySessionCookie(session, true)
    const role = decoded?.role || decoded?.claims?.role || decoded?.customClaims?.role || null
    return NextResponse.json({ ok: true, uid: decoded.uid, role })
  } catch (err: any) {
    console.error('admin.me error', err?.message || err)
    return NextResponse.json({ error: 'unauthenticated' }, { status: 401 })
  }
}
