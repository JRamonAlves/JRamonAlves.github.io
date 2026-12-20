import { useId, useState } from 'react'
import type { Copy } from '../content'
import { Section } from './Section'

/** Uniform random integer in [0, max) from the Web Crypto API, without modulo bias. */
function randomInt(max: number): number {
  const limit = Math.floor(0x1_0000_0000 / max) * max
  const buf = new Uint32Array(1)
  for (;;) {
    crypto.getRandomValues(buf)
    const v = buf[0] ?? 0
    if (v < limit) return v % max
  }
}

/** Fisher–Yates shuffle, then each person gives to the next one, closing a single cycle. */
function draw(names: readonly string[]): string[] {
  const order = [...names]
  for (let i = order.length - 1; i > 0; i--) {
    const j = randomInt(i + 1)
    const a = order[i]
    const b = order[j]
    if (a === undefined || b === undefined) continue
    order[i] = b
    order[j] = a
  }
  return order
}

function parse(text: string): string[] {
  return [...new Set(text.split('\n').map((n) => n.trim()).filter(Boolean))].slice(0, 12)
}

export function DrawDemo({ t }: { t: Copy }) {
  const d = t.draw
  const fieldId = useId()
  const [text, setText] = useState(d.sample)
  const [order, setOrder] = useState<string[] | null>(() => draw(parse(d.sample)))
  const [round, setRound] = useState(0)
  const names = parse(text)
  const tooFew = names.length < 3

  const run = () => {
    if (tooFew) return
    setOrder(draw(names))
    setRound((r) => r + 1)
  }

  return (
    <Section labelledBy="sorteio-title" className="border-t border-line">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <h2 id="sorteio-title" className="section-title m-0 max-w-[14ch]">
            {d.heading}
          </h2>
          <p className="lede mt-6 mb-0 max-w-[42ch]">{d.intro}</p>

          <label htmlFor={fieldId} className="mt-8 block text-[0.9375rem] font-[600]">
            {d.namesLabel}
          </label>
          <textarea
            id={fieldId}
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={6}
            className="mt-2 block w-full resize-y rounded-lg border border-line bg-surface p-3 font-sans text-base leading-relaxed text-ink focus:border-ink focus:outline-none"
          />
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <button type="button" className="ts-button is-mark" onClick={run} disabled={tooFew} aria-disabled={tooFew}>
              {order ? d.again : d.button}
            </button>
            {tooFew && <span className="text-[0.9375rem] text-muted">{d.tooFew}</span>}
          </div>
        </div>

        <div aria-live="polite">
          <h3 className="sr-only">{d.resultLabel}</h3>
          <Cycle names={order ?? names} drawn={order !== null} round={round} />
          {order && (
            <ol className="mt-6 mb-0 grid list-none gap-x-8 p-0 sm:grid-cols-2" key={round}>
              {order.map((giver, i) => {
                const receiver = order[(i + 1) % order.length]
                return (
                  <li
                    key={giver}
                    className="draw-row flex items-baseline gap-2 border-t border-line py-2.5 text-[1.0625rem]"
                    style={{ animationDelay: `${i * 60}ms` }}
                  >
                    <span className="font-[680]">{giver}</span>
                    <span className="text-muted">{d.gives}</span>
                    <span className="font-[680]">{receiver}</span>
                  </li>
                )
              })}
            </ol>
          )}
          <p className="mt-6 mb-0 max-w-[60ch] text-[0.9375rem] leading-relaxed text-muted">{d.note}</p>
        </div>
      </div>
    </Section>
  )
}

function Cycle({ names, drawn, round }: { names: readonly string[]; drawn: boolean; round: number }) {
  const n = names.length
  const size = 560
  const c = size / 2
  const r = 175
  const point = (i: number) => {
    const a = (i / Math.max(n, 1)) * Math.PI * 2 - Math.PI / 2
    return { x: c + r * Math.cos(a), y: c + r * Math.sin(a), a }
  }

  return (
    <svg viewBox={`-70 0 ${size + 140} ${size}`} className="mx-auto block h-auto w-full max-w-[38rem] overflow-visible" aria-hidden="true">
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 10 5 0 10z" fill="var(--mark)" />
        </marker>
      </defs>
      {drawn &&
        n >= 2 &&
        names.map((name, i) => {
          const p = point(i)
          const q = point((i + 1) % n)
          // Shorten each chord so arrows stop at the node edge.
          const dx = q.x - p.x
          const dy = q.y - p.y
          const len = Math.hypot(dx, dy) || 1
          const pad = 22
          return (
            <line
              key={`${round}-${name}`}
              x1={p.x + (dx / len) * pad}
              y1={p.y + (dy / len) * pad}
              x2={q.x - (dx / len) * pad}
              y2={q.y - (dy / len) * pad}
              stroke="var(--mark)"
              strokeWidth="2.5"
              markerEnd="url(#arrow)"
              className="draw-row"
              style={{ animationDelay: `${i * 60}ms` }}
            />
          )
        })}
      {names.map((name, i) => {
        const p = point(i)
        const lx = c + (r + 36) * Math.cos(p.a)
        const ly = c + (r + 36) * Math.sin(p.a)
        const anchor = Math.abs(Math.cos(p.a)) < 0.3 ? 'middle' : Math.cos(p.a) > 0 ? 'start' : 'end'
        return (
          <g key={name}>
            <circle cx={p.x} cy={p.y} r="12" fill={drawn ? 'var(--ink)' : 'var(--soft)'} stroke="var(--ink)" strokeWidth="2" />
            <text
              x={lx}
              y={ly}
              textAnchor={anchor}
              dominantBaseline="middle"
              fill="var(--ink)"
              style={{ font: '600 22px Figtree, system-ui, sans-serif' }}
            >
              {name}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
