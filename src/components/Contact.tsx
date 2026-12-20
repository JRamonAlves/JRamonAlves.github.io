import { links, type Copy } from '../content'
import { Section } from './Section'

export function Contact({ t }: { t: Copy }) {
  const c = t.contact
  return (
    <Section id="contato" labelledBy="contato-title" className="border-t border-line">
      <h2 id="contato-title" className="ts-title m-0 text-[clamp(3rem,11vw,10.5rem)] leading-[0.95]">
        {c.heading}
      </h2>
      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <p className="lede m-0 max-w-[46ch]">{c.context}</p>
        <div className="flex flex-col items-start gap-3 md:items-end">
          <a className="ts-button is-mark" href={links.email}>
            {c.email}
          </a>
          <p className="m-0 text-[1rem] text-muted">{links.emailText}</p>
          <p className="m-0 flex gap-5 text-[1.0625rem]">
            <a className="quiet-link" href={links.linkedin} target="_blank" rel="noreferrer">
              {c.linkedin}
            </a>
            <a className="quiet-link" href={links.github} target="_blank" rel="noreferrer">
              {c.github}
            </a>
          </p>
        </div>
      </div>
    </Section>
  )
}
