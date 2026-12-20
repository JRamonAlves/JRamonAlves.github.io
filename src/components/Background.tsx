import type { Copy } from '../content'
import { Section } from './Section'

export function Background({ t }: { t: Copy }) {
  const b = t.background
  return (
    <Section labelledBy="formacao-title" className="border-t border-line">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-16">
        <div>
          <h2 id="formacao-title" className="section-title m-0">
            {b.heading}
          </h2>
          <dl className="mt-10 mb-0">
            {b.rows.map((r) => (
              <div key={r.label} className="grid grid-cols-1 gap-1 border-t border-line py-5 sm:grid-cols-[minmax(0,2fr)_minmax(0,5fr)] sm:gap-6">
                <dt className="text-[1rem] font-[600] text-muted">{r.label}</dt>
                <dd className="m-0">
                  <span className="block text-[1.25rem] font-[700] leading-snug">{r.value}</span>
                  <span className="mt-1 block text-[1rem] leading-relaxed text-muted">{r.detail}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <aside className="self-end rounded-xl bg-[#141614] p-6 font-mono text-[0.875rem] leading-relaxed text-[#d9dbd4] sm:p-7">
          <p className="m-0 font-sans text-[1rem] font-[650] text-white">{b.homelabTitle}</p>
          <ul className="mt-4 mb-0 list-none p-0">
            {b.homelab.map((line) => (
              <li key={line} className="border-t border-white/10 py-2.5">
                {line}
              </li>
            ))}
          </ul>
          <p className="mt-4 mb-0 font-sans text-[0.9375rem] text-[#a9aca3]">{b.homelabNote}</p>
        </aside>
      </div>
    </Section>
  )
}
