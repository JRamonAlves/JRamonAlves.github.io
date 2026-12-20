import { useState } from 'react'
import { techs, type Copy, type Tech } from '../content'
import { Section } from './Section'

export function ProjectIndex({ t }: { t: Copy }) {
  const ix = t.index
  const [filter, setFilter] = useState<Tech | null>(null)
  const visible = filter ? ix.projects.filter((p) => p.tags.includes(filter)) : ix.projects
  const total = ix.projects.length

  const chip = (on: boolean) =>
    `cursor-pointer rounded-full border px-3.5 py-1.5 text-[0.9375rem] font-[600] transition-colors ${
      on ? 'border-ink bg-ink text-paper' : 'border-line bg-transparent text-ink hover:border-ink'
    }`

  return (
    <Section id="lista" labelledBy="lista-title">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="lista-title" className="section-title m-0">
          {ix.heading}
        </h2>
        <p className="m-0 text-[1rem] text-muted tabular-nums" aria-live="polite">
          {ix.showing(visible.length, total)}
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label={ix.filterLabel}>
        <button type="button" aria-pressed={filter === null} onClick={() => setFilter(null)} className={chip(filter === null)}>
          {ix.all}
        </button>
        {techs.map((tech) => (
          <button
            key={tech}
            type="button"
            aria-pressed={filter === tech}
            onClick={() => setFilter(filter === tech ? null : tech)}
            className={chip(filter === tech)}
          >
            {tech === 'Cloud' ? 'Cloud / IaC' : tech}
          </button>
        ))}
      </div>

      <div className="mt-10 hidden grid-cols-[minmax(0,4fr)_minmax(0,4fr)_minmax(0,4fr)_minmax(0,2.4fr)] gap-6 pb-3 text-[0.875rem] font-[600] text-muted lg:grid">
        <span>{ix.cols.name}</span>
        <span>{ix.cols.role}</span>
        <span>{ix.cols.stack}</span>
        <span>{ix.cols.period}</span>
      </div>
      <ul className="m-0 mt-4 list-none border-b border-line p-0 lg:mt-0">
        {visible.map((p) => (
          <li
            key={p.id}
            className="grid grid-cols-1 gap-x-6 gap-y-1.5 border-t border-line py-5 lg:grid-cols-[minmax(0,4fr)_minmax(0,4fr)_minmax(0,4fr)_minmax(0,2.4fr)]"
          >
            <div>
              <h3 className="m-0 text-[1.3125rem] font-[740] leading-tight">
                {p.link ? (
                  <a href={p.link.href} target="_blank" rel="noreferrer" className="quiet-link">
                    {p.name}
                  </a>
                ) : (
                  p.name
                )}
              </h3>
              <p className="mt-1 mb-0 text-[1rem] leading-snug text-muted">{p.what}</p>
            </div>
            <p className="m-0 text-[1rem] leading-snug">{p.role}</p>
            <p className="m-0 text-[1rem] leading-snug text-muted">{p.stack}</p>
            <div className="text-[0.9375rem] leading-snug">
              <p className="m-0 tabular-nums">{p.period}</p>
              <p className="mt-1 mb-0 text-muted">{p.link ? `${p.status} · ${p.link.label}` : p.status}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
