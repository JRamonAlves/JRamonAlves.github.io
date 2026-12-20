import { useState } from 'react'
import { commitSubjects, type Copy } from '../content'
import { MergeIcon } from './icons'
import { Section } from './Section'

const PLAN_STEPS = 10

export function Method({ t }: { t: Copy }) {
  const m = t.method
  const [step, setStep] = useState(0)
  const total = m.steps.length
  const merged = step === total - 1
  const built = step >= 1
  const reviewed = step >= 2
  const current = m.steps[step]

  return (
    <Section id="como-trabalho" labelledBy="metodo-title" className="border-t border-line">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div>
          <h2 id="metodo-title" className="section-title m-0 max-w-[13ch]">
            {m.heading}
          </h2>
          <p className="lede mt-6 mb-0 max-w-[44ch]">{m.intro}</p>

          <ol className="mt-10 mb-0 list-none p-0">
            {m.steps.map((s, i) => {
              const on = i === step
              const done = i < step
              return (
                <li key={s.name} className="border-t border-line">
                  <button
                    type="button"
                    aria-current={on ? 'step' : undefined}
                    onClick={() => setStep(i)}
                    className="flex w-full cursor-pointer items-baseline gap-4 bg-transparent px-0 py-4 text-left text-ink"
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-1 h-3 w-3 shrink-0 rounded-full border-2 transition-colors ${
                        on ? 'border-mark bg-mark' : done ? 'border-mark bg-transparent' : 'border-line bg-transparent'
                      }`}
                    />
                    <span className="min-w-0">
                      <span className={`block text-[1.25rem] font-[720] ${on ? '' : 'text-muted'}`}>{s.name}</span>
                      {on && <span className="mt-1.5 block text-[1.0625rem] leading-relaxed text-pretty">{s.text}</span>}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>

          <div className="mt-6 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="cursor-pointer rounded-md border border-line bg-transparent px-4 py-2.5 text-base font-[600] text-ink disabled:cursor-not-allowed disabled:opacity-40"
            >
              {m.prev}
            </button>
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(total - 1, s + 1))}
              disabled={step === total - 1}
              className="ts-button disabled:cursor-not-allowed disabled:opacity-40"
            >
              {m.next}
            </button>
            <span className="ml-auto text-[0.9375rem] text-muted" aria-live="polite">
              {m.stepOf(step + 1, total)}
              {current ? `: ${current.name}` : ''}
            </span>
          </div>
        </div>

        {/* The pull request from the opening, shown at the stage selected on the left. */}
        <article
          aria-label={`${m.card.repo} #1`}
          className="self-start rounded-xl border border-line bg-surface p-5 sm:p-7 lg:sticky lg:top-6"
        >
          <p className="m-0 font-mono text-[0.875rem] text-muted">{m.card.repo}</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
            <h3 className="m-0 text-[clamp(1.375rem,2vw,1.75rem)] font-[760] leading-tight">
              {m.card.title} <span className="font-[480] text-muted">#1</span>
            </h3>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.875rem] font-[650] transition-colors ${
                merged ? 'bg-mark text-mark-ink' : 'bg-soft text-ink'
              }`}
            >
              <span className="h-3.5 w-3.5">
                <MergeIcon />
              </span>
              {merged ? m.card.merged : m.card.open}
            </span>
          </div>

          <div className="mt-6">
            <p className="m-0 text-[0.9375rem] font-[600]">{m.card.planned}</p>
            <div className="mt-2.5 grid grid-cols-10 gap-1.5" aria-hidden="true">
              {Array.from({ length: PLAN_STEPS }, (_, i) => (
                <span
                  key={i}
                  className={`h-2.5 rounded-sm transition-colors duration-500 ${built ? 'bg-mark' : 'bg-soft'}`}
                  style={{ transitionDelay: built ? `${i * 50}ms` : '0ms' }}
                />
              ))}
            </div>
          </div>

          <div className={`mt-6 transition-opacity duration-300 ${built ? 'opacity-100' : 'opacity-35'}`}>
            <p className="m-0 text-[0.9375rem] font-[600]">{m.card.commitsLabel}</p>
            <ul className="mt-2 mb-0 list-none p-0 font-mono text-[0.8125rem] leading-snug" lang="pt-BR">
              {commitSubjects.map((c) => (
                <li key={c} className="border-t border-line py-2 text-pretty break-words">
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-3 mb-0 font-mono text-[0.8125rem]">
              <span className="text-mark">{m.card.diff.split(' ')[0]}</span>{' '}
              <span className="text-muted">{m.card.diff.split(' ')[1]}</span>
            </p>
          </div>

          <p
            className={`mt-6 mb-0 border-t border-line pt-4 text-[0.9375rem] transition-opacity duration-300 ${
              reviewed ? 'opacity-100' : 'opacity-35'
            }`}
          >
            {m.card.reviewers}
          </p>
          <p
            className={`mt-2 mb-0 font-mono text-[0.8125rem] text-muted transition-opacity duration-300 ${
              merged ? 'opacity-100' : 'opacity-35'
            }`}
          >
            {m.card.ci}
          </p>
        </article>
      </div>

      <p className="mt-14 mb-0 max-w-[62ch] border-l-2 border-mark pl-5 text-[1.125rem] leading-relaxed text-pretty">
        {m.scope}
      </p>
    </Section>
  )
}
