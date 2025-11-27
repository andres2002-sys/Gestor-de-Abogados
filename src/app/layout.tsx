import '../styles/globals.css'
import React from 'react'
import ThemeProvider from '../context/ThemeProvider'
import LanguageProvider from '../context/LanguageProvider'
import { AuthProvider } from '../context/AuthContext'
import Navbar from '../components/Navbar'

export const metadata = {
  title: 'Proyecto Abogados',
  description: 'Gestión integral para despachos de abogados — Next.js + Firebase + WhatsApp + IA',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <ThemeProvider>
          <LanguageProvider>
            <AuthProvider>
              <div className="min-h-screen bg-slate-50 text-slate-900">
                <header className="border-b bg-white shadow-sm">
                  <div className="max-w-7xl mx-auto px-4 py-3">
                    <Navbar />
                  </div>
                </header>
                <main className="max-w-7xl mx-auto px-4 py-6">{children}</main>
              </div>
            </AuthProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
