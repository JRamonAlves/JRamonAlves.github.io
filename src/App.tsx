import { useEffect, useState } from 'react'
import { Background } from './components/Background'
import { Contact } from './components/Contact'
import { Decisions } from './components/Decisions'
import { DrawDemo } from './components/DrawDemo'
import { Method } from './components/Method'
import { Opening } from './components/Opening'
import { ProjectIndex } from './components/ProjectIndex'
import { Research } from './components/Research'
import { Selected } from './components/Selected'
import { copy, type Lang } from './content'

const STORAGE_KEY = 'lang'

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'pt' || saved === 'en') return saved
  } catch {
    // Storage can be blocked; fall back to the browser language.
  }
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang)
  const t = copy[lang]

  useEffect(() => {
    document.documentElement.lang = t.htmlLang
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Not critical: the choice just won't be remembered.
    }
  }, [lang, t.htmlLang])

  return (
    <>
      <Opening t={t} onSwitch={() => setLang(t.switchTo)} />
      <main>
        <Selected t={t} />
        <Method t={t} />
        <Decisions t={t} />
        <DrawDemo t={t} key={`draw-${lang}`} />
        <Research t={t} />
        <ProjectIndex t={t} />
        <Background t={t} />
        <Contact t={t} />
      </main>
      <footer className="wrap border-t border-line py-8 text-[0.9375rem] text-muted">
        <p className="m-0">
          © 2026 José Ramon Severo Alves. {t.footer}
        </p>
      </footer>
    </>
  )
}
