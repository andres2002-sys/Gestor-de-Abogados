import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  try {
    const session = req.cookies.get('session')?.value
    if (!session) return NextResponse.json({ error: 'unauthenticated' }, { status: 401 })

    const adminHelpers = await import('../../../../services/admin.server')
    const { auth } = await adminHelpers.initAdmin()
    const decoded = await auth.verifySessionCookie(session, true)
    const role = decoded?.role || decoded?.claims?.role || decoded?.customClaims?.role || null
    if (role !== 'ADMIN') return NextResponse.json({ error: 'forbidden' }, { status: 403 })

    // list users (basic info)
    const list = await auth.listUsers(100)
    const users = list.users.map((u:any) => ({ uid: u.uid, email: u.email, displayName: u.displayName, role: u.customClaims?.role }))
    return NextResponse.json({ ok: true, users })
  } catch (err: any) {
    console.error('admin.users error', err?.message || err)
    return NextResponse.json({ error: 'server error' }, { status: 500 })
  }
}
