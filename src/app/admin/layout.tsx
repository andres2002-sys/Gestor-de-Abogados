import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

// Server-side layout that protects all /admin routes by verifying the session cookie
// and ensuring the user has the ADMIN role. This expects firebase-admin credentials
// to be available in the server environment (see README and .env.example).

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = cookies().get('session')?.value
  if (!session) {
    redirect('/auth/login')
  }

  try {
    const adminHelpers = await import('../../services/admin.server')
    const { auth } = await adminHelpers.initAdmin()
    const decoded = await auth.verifySessionCookie(session!, true)
    const role = decoded?.role || decoded?.claims?.role || decoded?.customClaims?.role || null
    if (role !== 'ADMIN') {
      redirect('/')
    }

    return (
      <div className="min-h-screen p-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">{children}</div>
      </div>
    )
  } catch (err) {
    // If verification fails, redirect to login
    console.error('admin layout verify error', err)
    redirect('/auth/login')
  }
}
