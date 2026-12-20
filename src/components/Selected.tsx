import { useState } from 'react'
import type { Copy } from '../content'
import { ArrowIcon } from './icons'
import { Section } from './Section'

type Id = Copy['selected']['items'][number]['id']

const bridgeContract = `goanime-bridge search    --query Q [--scope all|ptbr|movietv] [--source NOME]
goanime-bridge seasons   --ref REF
goanime-bridge episodes  --ref REF [--season N] [--audio Dublado|Legendado]
goanime-bridge download  --ref REF --episode N [--season N] [--audio A] --out ARQUIVO.part
goanime-bridge --version`

const rhsRoutes = [
  ['GET', '/live'],
  ['GET', '/getServices'],
  ['GET', '/countServices'],
  ['GET', '/getValues?key=<key>'],
  ['POST', '/setValues?key=<key>&value=<value>'],
  ['GET', '/docs'],
] as const

export function Selected({ t }: { t: Copy }) {
  const s = t.selected
  const [active, setActive] = useState<Id>('mimo')
  const item = s.items.find((i) => i.id === active) ?? s.items[0]
  if (!item) return null

  return (
    <Section id="projetos" labelledBy="projetos-title">
      <h2 id="projetos-title" className="section-title m-0 max-w-[14ch]">
        {s.heading}
      </h2>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-14">
        <ul className="m-0 flex list-none flex-col p-0" aria-label={s.heading}>
          {s.items.map((i) => {
            const on = i.id === active
            return (
              <li key={i.id} className="border-t border-line last:border-b">
                <button
                  type="button"
                  aria-pressed={on}
                  aria-controls="selected-view"
                  onClick={() => setActive(i.id)}
                  className={`group block w-full cursor-pointer bg-transparent px-0 py-5 text-left text-ink transition-colors ${on ? '' : 'opacity-60 hover:opacity-100'}`}
                >
                  <span className="flex items-baseline justify-between gap-4">
                    <span className="ts-title text-[clamp(1.5rem,2.3vw,2.25rem)] leading-tight">{i.name}</span>
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 shrink-0 rounded-full transition-colors ${on ? 'bg-mark' : 'bg-transparent'}`}
                    />
                  </span>
                  <span className="mt-1.5 block text-[1.0625rem] leading-snug text-muted">{i.line}</span>
                </button>
              </li>
            )
          })}
        </ul>

        <div id="selected-view" aria-live="polite" className="min-w-0">
          <ProjectView id={item.id} t={t} />
          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-10">
            <div>
              <p className="m-0 text-[0.9375rem] font-[650] text-mark">{item.status}</p>
              <p className="mt-2 mb-0 text-[1.0625rem] leading-relaxed text-pretty">{item.body}</p>
            </div>
            <div className="flex flex-col items-start gap-3 md:items-end md:pt-7">
              <a className="ts-button" href={item.link.href} target="_blank" rel="noreferrer">
                <span className="inline-flex flex-wrap items-center justify-center gap-2">
                  {item.link.label}
                  <span className="h-4 w-4">
                    <ArrowIcon />
                  </span>
                </span>
              </a>
              {item.extra && (
                <a className="quiet-link" href={item.extra.href} target="_blank" rel="noreferrer">
                  {item.extra.label}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

function ProjectView({ id, t }: { id: Id; t: Copy }) {
  const s = t.selected
  if (id === 'mimo') {
    return (
      <figure className="m-0">
        <div className="relative pr-[12%] pb-[6%]">
          <img
            src="/img/mimo-desktop.webp"
            width={1440}
            height={900}
            alt={s.mimoAlt}
            className="block h-auto w-full rounded-lg border border-line"
          />
          <img
            src="/img/mimo-phone.webp"
            width={390}
            height={844}
            alt={s.mimoPhoneAlt}
            loading="lazy"
            className="absolute right-0 bottom-0 block h-auto w-[22%] rounded-[0.9rem] border-4 border-[#161616] bg-[#161616] shadow-[0_18px_40px_-18px_rgb(0_0_0/0.45)]"
          />
        </div>
        <figcaption className="mt-3 text-[0.875rem] text-muted">{s.mimoCaption}</figcaption>
      </figure>
    )
  }
  if (id === 'goanime') {
    return (
      <figure className="m-0">
        <pre className="m-0 aspect-[16/10] overflow-auto rounded-lg bg-[#141614] p-5 font-mono text-[clamp(0.75rem,1vw,0.9375rem)] leading-[1.8] text-[#d9dbd4] sm:p-8">
          <code>
            {bridgeContract.split('\n').map((line) => {
              const [cmd, ...rest] = line.split(/(?<=bridge)\s/)
              return (
                <span key={line} className="block whitespace-pre">
                  <span className="text-[#7fd39b]">{cmd}</span> {rest.join(' ')}
                </span>
              )
            })}
            <span className="mt-5 block whitespace-pre text-[#8d9089]">
              {'# download → NDJSON: resolving, progress, done | error\n# exit 5: cancelado (SIGTERM), apaga o parcial'}
            </span>
          </code>
        </pre>
        <figcaption className="mt-3 text-[0.875rem] text-muted">{s.goanimeCaption}</figcaption>
      </figure>
    )
  }
  return (
    <figure className="m-0">
      <div className="aspect-[16/10] overflow-auto rounded-lg bg-[#141614] p-5 font-mono text-[clamp(0.8125rem,1.05vw,1rem)] text-[#d9dbd4] sm:p-8">
        <p className="m-0 mb-5 text-[#8d9089]">Web client → Axum REST API → Redis</p>
        <ul className="m-0 list-none p-0">
          {rhsRoutes.map(([method, path]) => (
            <li key={path} className="flex gap-4 border-t border-white/10 py-2.5">
              <span className={`w-12 shrink-0 ${method === 'POST' ? 'text-[#e7b96a]' : 'text-[#7fd39b]'}`}>{method}</span>
              <span className="break-all">{path}</span>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-3 text-[0.875rem] text-muted">{s.rhsCaption}</figcaption>
    </figure>
  )
}
