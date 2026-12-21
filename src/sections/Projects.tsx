import { useState } from "react";
import goanimeLibrary from "../assets/goanime-library.webp";
import mimoEn from "../assets/mimo-en.webp";
import mimoPt from "../assets/mimo-pt.webp";
import { OutIcon } from "../components/Icons";
import { links, type Lang, type ProjectGroup } from "../content";
import { PageTitle, SectionTitle, type PageProps } from "./shared";

type Filter = "all" | ProjectGroup;
const FILTERS: readonly Filter[] = ["all", "personal", "research", "university"];

export function Projects({ t, lang, headingRef }: PageProps & { lang: Lang }) {
  const p = t.projects;
  const [filter, setFilter] = useState<Filter>("all");
  const shown = p.list.filter((item) => filter === "all" || item.group === filter);

  return (
    <>
      <PageTitle headingRef={headingRef} className="text-[clamp(2rem,1.4rem+2vw,3rem)] leading-tight">
        {p.title}
      </PageTitle>

      {/* Mimo Secreto: the screenshot follows the site language, because the product has both. */}
      <section aria-labelledby="mimo" className="mt-10">
        <figure className="overflow-hidden rounded-2xl border border-line bg-ink">
          <img
            key={lang}
            src={lang === "pt" ? mimoPt : mimoEn}
            alt={p.mimo.alt}
            width={1280}
            height={lang === "pt" ? 860 : 800}
            className="fade-in block h-auto w-full"
            loading="eager"
          />
        </figure>
        <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-12">
          <div>
            <h2 id="mimo" className="text-[clamp(1.9rem,1.4rem+1.6vw,2.6rem)] leading-tight font-semibold">
              Mimo Secreto
            </h2>
            <p className="mt-1 text-gold">{p.mimo.status}</p>
            <p className="mt-3 text-lg leading-relaxed text-muted">{p.mimo.text}</p>
            <a href={links.mimo} className="link mt-5 inline-flex min-h-11 items-center gap-1 text-lg">
              {p.mimo.action}
              <OutIcon />
            </a>
          </div>
          <ul className="grid content-start gap-3 border-t border-line pt-5 lg:border-t-0 lg:border-l lg:pt-1 lg:pl-8">
            {p.mimo.facts.map((f) => (
              <li key={f} className="leading-snug">
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* GoAnime Web: a closer, wider crop that runs to the panel edges. */}
      <section aria-labelledby="goanime" className="mt-24">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-12">
          <ul className="order-2 grid content-start gap-3 border-t border-line pt-5 lg:order-1 lg:border-t-0 lg:border-r lg:pt-1 lg:pr-8">
            {p.goanime.facts.map((f) => (
              <li key={f} className="leading-snug">
                {f}
              </li>
            ))}
          </ul>
          <div className="order-1 lg:order-2">
            <h2 id="goanime" className="text-[clamp(1.9rem,1.4rem+1.6vw,2.6rem)] leading-tight font-semibold">
              GoAnime Web
            </h2>
            <p className="mt-1 text-gold">{p.goanime.status}</p>
            <p className="mt-3 text-lg leading-relaxed text-muted">{p.goanime.text}</p>
            <a href={links.goanime} className="link mt-5 inline-flex min-h-11 items-center gap-1 text-lg">
              {p.goanime.action}
              <OutIcon />
            </a>
          </div>
        </div>
        <figure className="-mx-5 mt-8 border-y border-line bg-ink sm:-mx-8 lg:-mx-10 xl:-mx-12">
          <img src={goanimeLibrary} alt={p.goanime.alt} width={1440} height={330} loading="lazy" className="block h-auto w-full" />
        </figure>
      </section>

      <section aria-labelledby="research" className="mt-24">
        <SectionTitle id="research">{p.research.title}</SectionTitle>
        <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <p className="text-[clamp(4.5rem,3rem+6vw,8.5rem)] leading-[0.9] font-semibold tracking-[-0.03em] text-gold">{p.research.figure}</p>
            <p className="mt-3 max-w-[22rem] text-xl leading-snug">{p.research.figureLabel}</p>
          </div>
          <p className="text-lg leading-relaxed text-muted">{p.research.text}</p>
        </div>
        <ul className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6">
          {p.research.facts.map((f) => (
            <li key={f.label}>
              <span className="block text-3xl font-semibold sm:text-4xl">{f.value}</span>
              <span className="mt-1 block text-sm leading-snug text-muted sm:text-base">{f.label}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">{p.research.note}</p>
      </section>

      <section aria-labelledby="index" className="mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle id="index">{p.indexTitle}</SectionTitle>
          <p className="text-muted" aria-live="polite">
            {p.shown(shown.length)}
          </p>
        </div>
        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label={p.indexTitle}>
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className="min-h-11 rounded-full border border-line px-4 text-[15px] text-muted transition-colors hover:text-text aria-pressed:border-gold aria-pressed:bg-gold aria-pressed:text-ink"
            >
              {p.filters[f]}
            </button>
          ))}
        </div>
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {shown.map((item) => (
            <li key={item.name} className="grid gap-2 py-5 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_auto] md:gap-6">
              <div>
                <h3 className="text-lg leading-snug font-semibold">{item.name}</h3>
                <p className="text-sm text-gold">
                  {item.status} <span aria-hidden="true">·</span> {item.year}
                </p>
              </div>
              <div>
                <p className="leading-relaxed">{item.text}</p>
                <p className="mt-1 text-sm text-muted">{item.stack}</p>
              </div>
              <div className="flex flex-wrap gap-x-4 md:flex-col md:items-end">
                {item.links.map((l) => (
                  <a key={l.href} href={l.href} className="link inline-flex min-h-11 items-center gap-0.5 md:min-h-0">
                    {l.label}
                    <OutIcon width={16} height={16} />
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
