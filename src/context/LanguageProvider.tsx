'use client'
import React, { createContext, useEffect, useState, ReactNode } from 'react'

export const LanguageContext = createContext({ lang: 'es', setLang: (s: 'es' | 'en') => { } })

export default function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<'es' | 'en'>('es')

  useEffect(() => {
    try {
      const saved = localStorage.getItem('lang') as 'es' | 'en' | null
      if (saved) setLangState(saved)
      else if (typeof navigator !== 'undefined') setLangState(navigator.language.startsWith('en') ? 'en' : 'es')
    } catch (e) { }
  }, [])

  function setLang(next: 'es' | 'en') {
    setLangState(next)
    localStorage.setItem('lang', next)
  }

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>
}
