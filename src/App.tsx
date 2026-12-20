import { useEffect, useState, type ReactNode } from 'react'
import { contact, copy, type Lang, type Project } from './content'

const STORAGE_KEY = 'lang'

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'pt') return saved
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
    <div className="mx-auto box-border w-full max-w-[46rem] px-4 sm:px-8">
      <header className="pt-12 pb-14 sm:pt-20 sm:pb-16">
        <div className="flex items-start justify-between gap-6">
          <h1 className="m-0 text-[clamp(2rem,6vw,2.75rem)] leading-[1.1] font-[720] tracking-[-0.015em]">
            José Ramon Severo Alves
          </h1>
          <button
            type="button"
            onClick={() => setLang(t.switchTo)}
            lang={t.switchTo === 'pt' ? 'pt-BR' : 'en'}
            className="mt-1 shrink-0 cursor-pointer rounded-md border border-line bg-transparent px-2.5 py-1 font-sans text-[0.9375rem] text-muted hover:text-ink"
          >
            {t.switchLabel}
          </button>
        </div>
        <p className="mt-3 mb-0 text-[1.1875rem] leading-snug text-muted">{t.role}</p>
        <ul className="mt-6 mb-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 text-base">
          <li>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </li>
          <li>
            <a href={contact.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={contact.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </li>
        </ul>
      </header>

      <main>
        <Section title={t.aboutTitle}>
          {t.about.map((p) => (
            <p key={p.slice(0, 24)} className="mt-0 mb-4 last:mb-0 text-pretty">
              {p}
            </p>
          ))}
        </Section>

        <Section title={t.projectsTitle}>
          <ul className="m-0 list-none p-0">
            {t.projects.map((p) => (
              <ProjectRow key={p.name} project={p} />
            ))}
          </ul>
        </Section>

        <Section title={t.techTitle}>
          <dl className="m-0">
            {t.tech.map((g) => (
              <div key={g.group} className="grid grid-cols-1 gap-x-6 py-1.5 sm:grid-cols-[9rem_minmax(0,1fr)]">
                <dt className="text-muted">{g.group}</dt>
                <dd className="m-0">{g.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </Section>
      </main>

      <footer className="border-t border-line py-10 text-[0.9375rem] text-muted">
        <p className="m-0">{t.closing}</p>
        <p className="mt-2 mb-0">
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
      </footer>
    </div>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-10 sm:py-12">
      <h2 className="mt-0 mb-5 text-[1.0625rem] font-[650]">{title}</h2>
      {children}
    </section>
  )
}

function ProjectRow({ project: p }: { project: Project }) {
  return (
    <li className="border-b border-line py-6 first:pt-0 last:border-b-0 last:pb-0">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="m-0 text-[1.25rem] leading-snug font-[680]">
          <a href={p.href} target="_blank" rel="noreferrer">
            {p.name}
          </a>
        </h3>
        {p.status && <span className="text-[0.9375rem] text-muted">{p.status}</span>}
      </div>
      <p className="mt-1.5 mb-0 text-pretty">{p.description}</p>
      <p className="mt-2 mb-0 text-[0.9375rem] text-muted">{p.stack.join(' · ')}</p>
      <p className="mt-3 mb-0 flex flex-wrap gap-x-5 gap-y-1 text-[0.9375rem]">
        {p.links.map((l) => (
          <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
            {l.label}
          </a>
        ))}
      </p>
    </li>
  )
}
