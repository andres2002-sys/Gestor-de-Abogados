import React, { useContext } from 'react'
import { LanguageContext } from '../context/LanguageProvider'

export default function LanguageSwitcher() {
  const { lang, setLang } = useContext(LanguageContext as any)

  return (
    <div className="flex gap-2 items-center">
      <button onClick={() => setLang('es')} className={`px-2 py-1 rounded text-xs ${lang === 'es' ? 'bg-slate-100' : ''}`}>ES</button>
      <button onClick={() => setLang('en')} className={`px-2 py-1 rounded text-xs ${lang === 'en' ? 'bg-slate-100' : ''}`}>EN</button>
    </div>
  )
}
