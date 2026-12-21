import { useState } from "react";
import goanimeLibrary from "../assets/goanime-library.webp";
import mimoEn from "../assets/mimo-en.webp";
import mimoPt from "../assets/mimo-pt.webp";
import { OutIcon } from "../components/Icons";
import type { Featured, Lang, ProjectGroup } from "../content";
import { PageTitle, SectionTitle, type PageProps } from "./shared";

type Filter = "all" | ProjectGroup;
const FILTERS: readonly Filter[] = ["all", "research", "university", "personal"];

const titleSize = "text-[clamp(1.9rem,1.4rem+1.6vw,2.6rem)] leading-tight font-semibold";

function ProjectText({ id, project }: { id: string; project: Featured }) {
  return (
    <div>
      <h2 id={id} className={titleSize}>
        {project.name}
      </h2>
      <p className="mt-1 text-gold">{project.status}</p>
      <p className="mt-4 max-w-[36rem] text-xl leading-snug text-balance">{project.text}</p>
      <p className="mt-3 text-muted">{project.stack}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        {project.links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-line bg-raised px-4 text-[17px] transition-colors hover:border-gold hover:text-gold"
          >
            {l.label}
            <OutIcon />
          </a>
        ))}
      </div>
    </div>
  );
}

export function Projects({ t, lang, headingRef }: PageProps & { lang: Lang }) {
  const p = t.projects;
  const { mimo, goanime, rhs } = p.featured;
  const [filter, setFilter] = useState<Filter>("all");
  const shown = p.list.filter((item) => filter === "all" || item.group === filter);

  return (
    <>
      <PageTitle headingRef={headingRef} className="text-[clamp(2rem,1.4rem+2vw,3rem)] leading-tight">
        {p.title}
      </PageTitle>
      <p className="mt-3 max-w-[40rem] text-lg leading-relaxed text-muted">{p.intro}</p>

      {/* Mimo Secreto: the screenshot follows the site language, because the product has both. */}
      <section aria-labelledby="mimo" className="mt-10">
        <figure className="overflow-hidden rounded-2xl border border-line bg-ink">
          <img
            key={lang}
            src={lang === "pt" ? mimoPt : mimoEn}
            alt={mimo.alt}
            width={1280}
            height={lang === "pt" ? 860 : 800}
            className="fade-in block h-auto w-full"
            loading="eager"
          />
        </figure>
        <div className="mt-7">
          <ProjectText id="mimo" project={mimo} />
        </div>
      </section>

      {/* GoAnime Web: a closer, wider crop that runs to the panel edges. */}
      <section aria-labelledby="goanime" className="mt-24">
        <ProjectText id="goanime" project={goanime} />
        <figure className="-mx-5 mt-8 border-y border-line bg-ink sm:-mx-8 lg:-mx-10 xl:-mx-12">
          <img src={goanimeLibrary} alt={goanime.alt} width={1440} height={330} loading="lazy" className="block h-auto w-full" />
        </figure>
      </section>

      {/* RHS has no public screenshot, so its own words carry it. */}
      <section aria-labelledby="rhs" className="mt-24 rounded-2xl border border-line bg-raised p-6 sm:p-8">
        <ProjectText id="rhs" project={rhs} />
      </section>

      <section aria-labelledby="other" className="mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle id="other">{p.otherTitle}</SectionTitle>
          <p className="text-muted" aria-live="polite">
            {p.shown(shown.length)}
          </p>
        </div>
        <p className="mt-2 text-muted">{p.otherIntro}</p>
        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label={p.otherTitle}>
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
            <li key={item.name} className="grid gap-2 py-5 md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] md:gap-6">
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
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
