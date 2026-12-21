import { useState } from "react";
import goanimeLibrary from "../assets/goanime-library.webp";
import mimoEn from "../assets/mimo-en.webp";
import mimoPt from "../assets/mimo-pt.webp";
import { OutIcon } from "../components/Icons";
import type { Featured, Lang, ProjectGroup } from "../content";
import { PageTitle, SectionTitle, type PageProps } from "./shared";

type Filter = "all" | ProjectGroup;
const FILTERS: readonly Filter[] = ["all", "research", "university", "personal"];

const splitStack = (stack: string) => stack.split(" · ");

const chip =
  "min-h-10 rounded-full border border-line px-3.5 text-[15px] text-muted transition-colors hover:text-text aria-pressed:border-gold aria-pressed:bg-gold aria-pressed:text-ink";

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
            className="out-button text-[17px]"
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
  const [tech, setTech] = useState<string | null>(null);

  // Technologies from every listed project, most used first.
  const counts = new Map<string, number>();
  for (const item of p.list) for (const name of splitStack(item.stack)) counts.set(name, (counts.get(name) ?? 0) + 1);
  const techs = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([name]) => name);

  const shown = p.list.filter(
    (item) => (filter === "all" || item.group === filter) && (tech === null || splitStack(item.stack).includes(tech)),
  );

  return (
    <>
      <PageTitle headingRef={headingRef} className="text-[clamp(2rem,1.4rem+2vw,3rem)] leading-tight">
        {p.title}
      </PageTitle>
      <p className="mt-3 max-w-[40rem] text-lg leading-relaxed text-muted">{p.intro}</p>

      {/* Mimo Secreto: the screenshot follows the site language, because the product has both. */}
      <section aria-labelledby="mimo" className="mt-10 grid items-center gap-7 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-10">
        <figure className="overflow-hidden rounded-2xl border border-line bg-ink">
          <img
            key={lang}
            src={lang === "pt" ? mimoPt : mimoEn}
            alt={mimo.alt}
            width={1280}
            height={800}
            className="fade-in block h-auto w-full"
            loading="eager"
          />
        </figure>
        <ProjectText id="mimo" project={mimo} />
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
        <SectionTitle id="other">{p.otherTitle}</SectionTitle>
        <p className="mt-2 text-muted">{p.otherIntro}</p>
        <div className="mt-5 grid gap-3">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={p.typeLabel}>
            <span className="w-24 text-sm text-muted">{p.typeLabel}</span>
            {FILTERS.map((f) => (
              <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={chip}>
                {p.filters[f]}
              </button>
            ))}
          </div>
          {/* On phones the many technologies scroll sideways instead of filling the screen. */}
          <div
            className="-mx-5 flex items-center gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
            role="group"
            aria-label={p.techLabel}
          >
            <span className="w-24 shrink-0 text-sm text-muted">{p.techLabel}</span>
            <button type="button" aria-pressed={tech === null} onClick={() => setTech(null)} className={`${chip} shrink-0`}>
              {p.anyTech}
            </button>
            {techs.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={tech === name}
                onClick={() => setTech(tech === name ? null : name)}
                className={`${chip} shrink-0`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-6 text-sm text-muted" aria-live="polite">
          {p.shown(shown.length)}
        </p>
        {shown.length === 0 && (
          <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-line py-5 text-muted">
            {p.empty}
            <button
              type="button"
              onClick={() => {
                setFilter("all");
                setTech(null);
              }}
              className="out-button text-[15px]"
            >
              {p.clear}
            </button>
          </p>
        )}
        <ul className={`mt-3 divide-y divide-line border-line ${shown.length ? "border-y" : ""}`}>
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
                <p className="mt-1 text-sm text-muted">
                  {splitStack(item.stack).map((name, k) => (
                    <span key={name}>
                      {k > 0 && " · "}
                      <span className={name === tech ? "text-gold" : undefined}>{name}</span>
                    </span>
                  ))}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
