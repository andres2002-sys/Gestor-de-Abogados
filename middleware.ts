import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Very small middleware skeleton for role-based protection.
// In a real deployment you'd validate and decode a secure cookie or a session token.

export function middleware(req: NextRequest) {
  const url = req.nextUrl.clone()

  // If accessing the /admin pages and no auth cookie -> redirect to login
  if (url.pathname.startsWith('/admin')) {
    const token = req.cookies.get('session')?.value
    if (!token) {
      url.pathname = '/auth/login'
      return NextResponse.redirect(url)
    }
    // TODO: validate token and roles with server-side API
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/dashboard/:path*']
}
