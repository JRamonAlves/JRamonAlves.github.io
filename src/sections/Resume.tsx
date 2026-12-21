/**
 * The Resume tab.
 *
 * @packageDocumentation
 */

import { ExternalLink } from "../components/Buttons";
import { PageTitle, SectionTitle } from "../components/Headings";
import type { Education, Job, StackArea } from "../content";
import type { PageProps } from "./types";

/** Experience as a timeline, then education, spoken languages and technologies. */
export function Resume({ t, headingRef }: PageProps) {
  const r = t.resume;

  return (
    <>
      <PageTitle headingRef={headingRef}>{r.title}</PageTitle>

      <section aria-labelledby="experience" className="mt-12">
        <SectionTitle id="experience">{r.experienceTitle}</SectionTitle>
        <ol className="mt-6 border-l border-line pl-6 sm:ml-2 sm:pl-8">
          {r.jobs.map((job) => (
            <JobEntry key={`${job.role} ${job.org}`} job={job} />
          ))}
        </ol>
      </section>

      <section aria-labelledby="education" className="mt-20">
        <SectionTitle id="education">{r.educationTitle}</SectionTitle>
        <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_14rem]">
          <ul className="grid gap-6">
            {r.education.map((item) => (
              <EducationEntry key={item.name} item={item} />
            ))}
          </ul>
          <div className="border-t border-line pt-5">
            <h3 className="text-lg font-semibold">{r.languagesTitle}</h3>
            <ul className="mt-2 grid gap-1 text-muted">
              {r.languages.map((language) => (
                <li key={language}>{language}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="stack" className="mt-20">
        <SectionTitle id="stack">{r.stackTitle}</SectionTitle>
        <p className="mt-2 text-muted">{r.stackIntro}</p>
        <dl className="mt-6 divide-y divide-line border-y border-line">
          {r.stack.map((row) => (
            <StackRow key={row.id} row={row} />
          ))}
        </dl>
      </section>
    </>
  );
}

/**
 * A role on the timeline, with a dot on the line and its projects as cards.
 *
 * @param props - The role to show.
 */
function JobEntry({ job }: { job: Job }) {
  return (
    <li className="relative pb-10 last:pb-0">
      <span aria-hidden="true" className="absolute top-[9px] -left-[31px] size-3 rounded-full bg-gold ring-4 ring-panel sm:-left-[39px]" />
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-lg leading-snug font-semibold">{job.role}</h3>
        <p className="text-sm text-gold">{job.dates}</p>
      </div>
      <p className="mt-1 text-sm text-muted">{job.org}</p>
      <p className="mt-3 max-w-[46rem] leading-relaxed">{job.summary}</p>
      {job.parts && (
        <ul className="mt-6 grid gap-3">
          {job.parts.map((part) => (
            <li key={part.name} className="rounded-2xl border border-line bg-raised p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h4 className="font-semibold">{part.name}</h4>
                <p className="text-sm text-gold">{part.dates}</p>
              </div>
              <p className="mt-2 max-w-[46rem] leading-relaxed text-muted">{part.text}</p>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

/**
 * A degree or certificate, with a link to verify it where one exists.
 *
 * @param props - The entry to show.
 */
function EducationEntry({ item }: { item: Education }) {
  return (
    <li className="border-t border-line pt-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="text-lg font-semibold">{item.name}</h3>
        <p className="text-sm text-gold">{item.dates}</p>
      </div>
      <p className="mt-1 text-sm text-muted">{item.where}</p>
      {(item.text ?? item.link) && (
        <div className="mt-2 leading-relaxed text-muted">
          {item.text && <p>{item.text}</p>}
          {item.link && (
            <div className="mt-3">
              <ExternalLink href={item.link.href}>{item.link.label}</ExternalLink>
            </div>
          )}
        </div>
      )}
    </li>
  );
}

/**
 * A row of the Technologies table: the area, its tools and where I used them.
 *
 * @param props - The row to show.
 */
function StackRow({ row }: { row: StackArea }) {
  return (
    <div className="grid gap-1 py-4 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-6">
      <dt className="font-semibold text-gold">{row.area}</dt>
      <dd>
        <p className="leading-relaxed">{row.tools}</p>
        <p className="mt-1 text-sm text-muted">{row.where}</p>
      </dd>
    </div>
  );
}
