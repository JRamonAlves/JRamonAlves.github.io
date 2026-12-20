import { useState } from 'react'
import type { Copy } from '../content'
import { Section } from './Section'

export function Decisions({ t }: { t: Copy }) {
  const d = t.decisions
  const [index, setIndex] = useState(0)
  const other = d.alternatives[index] ?? d.alternatives[0]

  return (
    <Section labelledBy="decisoes-title" className="border-t border-line">
      <h2 id="decisoes-title" className="section-title m-0 max-w-[18ch]">
        {d.heading}
      </h2>
      <p className="lede mt-6 mb-0 max-w-[58ch]">{d.intro}</p>

      <div className="mt-10 flex flex-wrap items-center gap-2" role="group" aria-label={d.compareLabel}>
        <span className="mr-2 text-[0.9375rem] text-muted">{d.compareLabel}</span>
        {d.alternatives.map((a, i) => (
          <button
            key={a.option}
            type="button"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={`cursor-pointer rounded-full border px-4 py-2 text-base font-[600] transition-colors ${
              i === index ? 'border-ink bg-ink text-paper' : 'border-line bg-transparent text-ink hover:border-ink'
            }`}
          >
            {a.option}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl bg-mark p-6 text-mark-ink sm:p-8">
          <p className="m-0 ts-title text-[clamp(1.75rem,3vw,2.75rem)] leading-tight">{d.chosen.option}</p>
          <p className="mt-4 mb-0 text-[1.125rem] leading-relaxed">{d.chosen.verdict}</p>
        </div>
        {other && (
          <div key={other.option} aria-live="polite" className="draw-row rounded-xl border border-line bg-surface p-6 sm:p-8">
            <p className="m-0 ts-title text-[clamp(1.75rem,3vw,2.75rem)] leading-tight text-muted line-through decoration-2">
              {other.option}
            </p>
            <p className="mt-4 mb-0 text-[1.125rem] leading-relaxed">{other.verdict}</p>
          </div>
        )}
      </div>
      <p className="mt-4 mb-0 text-[0.875rem] text-muted">{d.source}</p>
    </Section>
  )
}
