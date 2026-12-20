import { useEffect, useRef, useState } from 'react'
import type { Copy } from '../content'

function useInView<T extends Element>() {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || seen) return
    if (!('IntersectionObserver' in window)) {
      setSeen(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [seen])
  return { ref, seen }
}

export function Research({ t }: { t: Copy }) {
  const r = t.research
  const v = r.vsentinel
  const a = r.autofix
  const bars = useInView<HTMLDivElement>()

  return (
    <section id="pesquisa" aria-labelledby="pesquisa-title" className="bg-ink text-paper">
      <div className="wrap py-[clamp(4rem,9vw,9rem)]">
        <h2 id="pesquisa-title" className="section-title m-0 max-w-[16ch]">
          {r.heading}
        </h2>
        <p className="mt-6 mb-0 max-w-[60ch] text-[clamp(1.125rem,1.35vw,1.375rem)] leading-relaxed text-paper/75">
          {r.intro}
        </p>

        {/* VSentinel: one large result, then the scale under it. */}
        <div className="mt-16 border-t border-paper/20 pt-10 lg:mt-24">
          <h3 className="m-0 text-[1.25rem] font-[720]">{v.name}</h3>
          <p className="mt-2 mb-0 max-w-[48ch] text-[1.125rem] text-paper/75">{v.question}</p>
          <p className="mt-8 mb-0 flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <span className="ts-title text-[clamp(6rem,19vw,17rem)] leading-[0.85] tabular-nums">{v.resultValue}</span>
            <span className="max-w-[22ch] text-[clamp(1.25rem,2vw,1.75rem)] leading-snug font-[560]">{v.result}</span>
          </p>
          <p className="mt-6 mb-0 max-w-[60ch] text-[1rem] leading-relaxed text-paper/70">{v.qualifier}</p>
          <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {v.scale.map((s) => (
              <div key={s.label} className="flex flex-col-reverse border-t border-paper/20 pt-3">
                <dt className="text-[0.9375rem] text-paper/70">{s.label}</dt>
                <dd className="m-0 ts-title text-[2.5rem] leading-none tabular-nums">{s.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 mb-0 max-w-[62ch] text-[1.0625rem] leading-relaxed">{v.mine}</p>
        </div>

        {/* PR auto-fix: two rates that move apart. */}
        <div className="mt-20 border-t border-paper/20 pt-10 lg:mt-28">
          <h3 className="m-0 text-[1.25rem] font-[720]">{a.name}</h3>
          <p className="mt-2 mb-0 max-w-[48ch] text-[1.125rem] text-paper/75">{a.question}</p>

          <div ref={bars.ref} className="mt-10 grid grid-cols-1 gap-7">
            <Bar label={a.barSaid} value={91} seen={bars.seen} strong />
            <Bar label={a.barMatched} value={7} seen={bars.seen} />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16">
            <p className="m-0 text-[1.1875rem] leading-relaxed text-pretty">{a.reading}</p>
            <div className="grid grid-cols-1 gap-4 text-[1rem] leading-relaxed text-paper/75">
              <p className="m-0">{a.scale}</p>
              <p className="m-0">{a.mine}</p>
              <p className="m-0 text-paper">{a.outcome}</p>
            </div>
          </div>
        </div>

        <p className="mt-20 mb-0 max-w-[70ch] border-t border-paper/20 pt-8 text-[1rem] leading-relaxed text-paper/70">
          {r.shoreline}
        </p>
      </div>
    </section>
  )
}

function Bar({ label, value, seen, strong = false }: { label: string; value: number; seen: boolean; strong?: boolean }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-[1.0625rem] font-[600]">{label}</span>
        <span className="ts-title text-[clamp(2rem,4vw,3.25rem)] leading-none tabular-nums">{value}%</span>
      </div>
      <div className="mt-2 h-4 overflow-hidden rounded-sm bg-paper/12">
        <div
          className={`h-full rounded-sm ${strong ? 'bg-paper' : 'bg-mark'} ${seen ? 'bar-fill' : 'scale-x-0'}`}
          style={{ width: `${value}%`, transformOrigin: 'left center' }}
        />
      </div>
    </div>
  )
}
