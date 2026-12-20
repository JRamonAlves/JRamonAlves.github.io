import { links, type Copy } from '../content'
import { MergeIcon } from './icons'

interface Props {
  t: Copy
  onSwitch: () => void
}

export function Opening({ t, onSwitch }: Props) {
  const o = t.opening
  const nav = [
    { href: '#projetos', label: t.nav.work },
    { href: '#como-trabalho', label: t.nav.method },
    { href: '#pesquisa', label: t.nav.research },
    { href: '#lista', label: t.nav.index },
    { href: '#contato', label: t.nav.contact },
  ]

  return (
    <header id="top" className="wrap ts-sentence">
      <nav className="menu flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3" aria-label="Principal">
        <a href="#top" rel="home" className="ts-title text-[1.375rem] text-ink no-underline">
          José Ramon
        </a>
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1 text-base font-[480]">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="hidden text-ink no-underline underline-offset-4 hover:underline sm:inline">
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onSwitch}
            lang={t.switchTo === 'en' ? 'en' : 'pt-BR'}
            className="cursor-pointer rounded-md border border-line bg-transparent px-2.5 py-1 text-base font-[560] text-ink hover:border-ink"
          >
            {t.switchLabel}
          </button>
        </div>
      </nav>

      <h1 className="title ts-title">
        {o.before}{' '}
        <a className="pr-chip" href="#como-trabalho" aria-label={`${o.chipLabel} ${o.chip}`}>
          <MergeIcon />
          {o.chip}
        </a>{' '}
        {o.after}
      </h1>

      <p className="context">{o.context}</p>

      <figure className="work m-0 rounded-xl border border-line bg-surface p-5 sm:p-6">
        <figcaption className="text-[0.9375rem] font-[600] text-ink">{o.proofTitle}</figcaption>
        <dl className="mt-4 grid grid-cols-3 gap-3">
          {o.proof.map((p) => (
            <div key={p.label} className="flex flex-col-reverse">
              <dt className="text-[0.875rem] leading-snug text-muted">{p.label}</dt>
              <dd className="m-0 ts-title text-[clamp(2rem,3.4vw,3rem)] leading-none tabular-nums">{p.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 mb-0 text-[0.875rem] text-muted">{o.proofNote}</p>
      </figure>

      <div className="action">
        <a className="ts-button is-mark" href={links.email}>
          {o.action}
        </a>
        <a className="quiet-link text-base" href="#projetos">
          {o.secondary}
        </a>
      </div>
    </header>
  )
}
