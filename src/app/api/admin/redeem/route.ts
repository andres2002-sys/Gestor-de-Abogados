import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { token, uid } = body || {}
  if (!token || !uid) return NextResponse.json({ error: 'token and uid are required' }, { status: 400 })

  try {
    const adminHelpers = await import('../../../../services/admin.server')
    const inviteData = await adminHelpers.redeemInvite(token)
    if (!inviteData) return NextResponse.json({ error: 'invalid or used token' }, { status: 400 })

    // set user role
    await adminHelpers.setUserRole(uid, inviteData.role || 'CLIENT')

    return NextResponse.json({ ok: true, role: inviteData.role })
  } catch (err: any) {
    console.error('redeem error', err?.message || err)
    return NextResponse.json({ error: err?.message || 'server error' }, { status: 500 })
  }
}
