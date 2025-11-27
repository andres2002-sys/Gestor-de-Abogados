'use client'

import React from 'react'
import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'

export default function Dashboard() {
  const { user } = useAuth()

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Hola, {user?.displayName || user?.email || 'Abogado'}
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Bienvenido a tu panel de gestión legal.
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/cases/new" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition shadow-sm">
            + Nuevo Caso
          </Link>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
          <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Casos Activos</h3>
          <p className="text-3xl font-bold mt-2 text-slate-900 dark:text-white">12</p>
          <Link href="/cases" className="text-blue-600 text-sm mt-4 inline-block hover:underline">Ver todos &rarr;</Link>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
          <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Mensajes Nuevos</h3>
          <p className="text-3xl font-bold mt-2 text-slate-900 dark:text-white">5</p>
          <span className="text-slate-400 text-sm mt-4 inline-block">WhatsApp & Email</span>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
          <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Próxima Audiencia</h3>
          <p className="text-xl font-bold mt-2 text-slate-900 dark:text-white">Mañana, 10:00 AM</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">Juzgado 4º Civil</p>
        </div>
      </div>

      <section>
        <h2 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">Accesos Rápidos</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link href="/cases" className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition text-center border border-slate-200 dark:border-slate-700">
            <span className="block text-2xl mb-2">📂</span>
            <span className="font-medium">Casos</span>
          </Link>
          <Link href="/calendar" className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition text-center border border-slate-200 dark:border-slate-700">
            <span className="block text-2xl mb-2">📅</span>
            <span className="font-medium">Agenda</span>
          </Link>
          <Link href="/documents" className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition text-center border border-slate-200 dark:border-slate-700">
            <span className="block text-2xl mb-2">📄</span>
            <span className="font-medium">Documentos</span>
          </Link>
          <Link href="/settings" className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition text-center border border-slate-200 dark:border-slate-700">
            <span className="block text-2xl mb-2">⚙️</span>
            <span className="font-medium">Configuración</span>
          </Link>
        </div>
      </section>
    </div>
  )
}
