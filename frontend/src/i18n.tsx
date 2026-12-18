import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
export type Lang = 'hi' | 'en'
export type L = { hi: string; en: string }
type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (x: L) => string }
const C = createContext<Ctx>(null as unknown as Ctx)
export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('lang') as Lang) || 'hi')
  useEffect(() => { localStorage.setItem('lang', lang); document.documentElement.lang = lang }, [lang])
  return <C.Provider value={{ lang, setLang, t: (x) => x[lang] }}>{children}</C.Provider>
}
export const useLang = () => useContext(C)
