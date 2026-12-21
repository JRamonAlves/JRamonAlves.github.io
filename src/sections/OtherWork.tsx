/**
 * The filterable "Other work" list on the Projects tab.
 *
 * @packageDocumentation
 */

import { useState, type ReactNode } from "react";
import { SectionTitle } from "../components/Headings";
import type { Project, SiteCopy } from "../content";
import { ALL_PROJECTS, areasInUse, filterProjects, GROUP_FILTERS, type ProjectQuery } from "../lib/projects";

/** Classes of a filter button; the pressed one turns gold. */
const CHIP =
  "min-h-9 shrink-0 rounded-full border border-line px-3 text-sm whitespace-nowrap text-muted transition-colors hover:text-text aria-pressed:border-gold aria-pressed:bg-gold aria-pressed:text-ink";

/** Props of {@link OtherWork}. */
export interface OtherWorkProps {
  /** Copy in the current language. */
  t: SiteCopy;
}

/**
 * Projects without their own section, with two filters: by field and by technology area.
 *
 * @remarks
 * The area filter reuses the rows of the Resume tab's Technologies table. Picking the active area
 * again clears it. When nothing matches both filters, one button clears them.
 */
export function OtherWork({ t }: OtherWorkProps) {
  const p = t.projects;
  const [query, setQuery] = useState<ProjectQuery>(ALL_PROJECTS);
  const areas = areasInUse(t.resume.stack, p.list);
  const shown = filterProjects(p.list, query);

  return (
    <section aria-labelledby="other" className="mt-20">
      <SectionTitle id="other">{p.otherTitle}</SectionTitle>
      <p className="mt-2 text-muted">{p.otherIntro}</p>

      <div className="mt-6 grid gap-3">
        <FilterRow label={p.typeLabel}>
          {GROUP_FILTERS.map((group) => (
            <Chip key={group} pressed={query.group === group} onClick={() => setQuery({ ...query, group })}>
              {p.filters[group]}
            </Chip>
          ))}
        </FilterRow>
        <FilterRow label={p.techLabel}>
          <Chip pressed={query.area === null} onClick={() => setQuery({ ...query, area: null })}>
            {p.anyTech}
          </Chip>
          {areas.map((row) => (
            <Chip
              key={row.id}
              pressed={query.area === row.id}
              onClick={() => setQuery({ ...query, area: query.area === row.id ? null : row.id })}
            >
              {row.short ?? row.area}
            </Chip>
          ))}
        </FilterRow>
      </div>

      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {p.shown(shown.length)}
      </p>
      {shown.length === 0 ? (
        <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-line py-5 text-muted">
          {p.empty}
          <button type="button" onClick={() => setQuery(ALL_PROJECTS)} className="out-button text-[15px]">
            {p.clear}
          </button>
        </p>
      ) : (
        <ul className="mt-3 divide-y divide-line border-y border-line">
          {shown.map((project) => (
            <ProjectRow key={project.name} project={project} />
          ))}
        </ul>
      )}
    </section>
  );
}

/**
 * A labelled row of filter buttons. It stays on one line and scrolls sideways if the panel is too
 * narrow, running to the panel edges on small screens.
 *
 * @param props - The row's name and its buttons.
 */
function FilterRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div
      className="-mx-5 flex items-center gap-1.5 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0"
      role="group"
      aria-label={label}
    >
      <span className="w-16 shrink-0 text-sm text-muted" aria-hidden="true">
        {label}
      </span>
      {children}
    </div>
  );
}

/**
 * A toggle button in a filter row.
 *
 * @param props - Whether it is on, what it does and its label.
 */
function Chip({ pressed, onClick, children }: { pressed: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-pressed={pressed} onClick={onClick} className={CHIP}>
      {children}
    </button>
  );
}

/**
 * A project of the list: name, status and year on the left, description and stack on the right.
 *
 * @param props - The project to show.
 */
function ProjectRow({ project }: { project: Project }) {
  return (
    <li className="grid gap-2 py-5 md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] md:gap-6">
      <div>
        <h3 className="text-lg leading-snug font-semibold">{project.name}</h3>
        <p className="text-sm text-gold">
          {project.status} <span aria-hidden="true">·</span> {project.year}
        </p>
      </div>
      <div>
        <p className="leading-relaxed">{project.text}</p>
        <p className="mt-1 text-sm text-muted">{project.stack}</p>
      </div>
    </li>
  );
}
