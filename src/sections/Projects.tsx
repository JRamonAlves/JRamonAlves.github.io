/**
 * The Projects tab.
 *
 * @packageDocumentation
 */

import goanimeTitle from "../assets/goanime-title.webp";
import mimoEn from "../assets/mimo-en.webp";
import mimoPt from "../assets/mimo-pt.webp";
import { ExternalLink } from "../components/Buttons";
import { PageTitle, SectionTitle } from "../components/Headings";
import type { Featured, FeaturedId, Lang } from "../content";
import { OtherWork } from "./OtherWork";
import type { PageProps } from "./types";

/** A screenshot file with its intrinsic size, which reserves its space before it loads. */
interface Screenshot {
  /** Image address from the build. */
  src: string;
  /** Width in pixels. */
  width: number;
  /** Height in pixels. */
  height: number;
}

/** Mimo Secreto's home page in each language, since the product has both. */
const MIMO_SHOTS: Readonly<Record<Lang, Screenshot>> = {
  en: { src: mimoEn, width: 1280, height: 800 },
  pt: { src: mimoPt, width: 1280, height: 800 },
};

/** GoAnime Web's title panel from its README, cropped so no download source is named. */
const GOANIME_SHOT: Screenshot = { src: goanimeTitle, width: 717, height: 800 };

/** Props of {@link Projects}. */
export interface ProjectsProps extends PageProps {
  /** The current language, which picks the Mimo Secreto screenshot. */
  lang: Lang;
}

/** Three featured projects, then the rest of my work as a filterable list. */
export function Projects({ t, lang, headingRef }: ProjectsProps) {
  const p = t.projects;
  const { mimo, goanime, rhs } = p.featured;

  return (
    <>
      <PageTitle headingRef={headingRef}>{p.title}</PageTitle>
      <p className="mt-5 max-w-[40rem] text-lg leading-relaxed text-muted">{p.intro}</p>

      {/* The key swaps the image element with the language, so the new screenshot fades in. */}
      <ProjectShowcase key={lang} id="mimo" project={mimo} shot={MIMO_SHOTS[lang]} eager className="mt-12" />
      <ProjectShowcase id="goanime" project={goanime} shot={GOANIME_SHOT} className="mt-20" />

      {/* RHS has no public screenshot, so its own words carry it. */}
      <section aria-labelledby="rhs" className="mt-20 rounded-2xl border border-line bg-raised p-5 sm:p-6">
        <ProjectText id="rhs" project={rhs} />
      </section>

      <OtherWork t={t} />
    </>
  );
}

/** Props of {@link ProjectShowcase}. */
interface ProjectShowcaseProps {
  /** Section id, also the heading's id. */
  id: FeaturedId;
  /** The project's copy. */
  project: Featured;
  /** The screenshot beside it. */
  shot: Screenshot;
  /** Load the image right away; for the first screenshot, which is near the top. */
  eager?: boolean;
  /** Spacing classes from the page. */
  className: string;
}

/** A featured project with its screenshot: side by side on wide screens, image first on small ones. */
function ProjectShowcase({ id, project, shot, eager = false, className }: ProjectShowcaseProps) {
  return (
    <section aria-labelledby={id} className={`grid items-center gap-7 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-10 ${className}`}>
      <figure className="overflow-hidden rounded-2xl border border-line bg-ink">
        <img
          src={shot.src}
          alt={project.alt}
          width={shot.width}
          height={shot.height}
          loading={eager ? "eager" : "lazy"}
          className="fade-in block h-auto w-full"
        />
      </figure>
      <ProjectText id={id} project={project} />
    </section>
  );
}

/**
 * A featured project's name, status, description, stack and links.
 *
 * @param props - The heading id and the project's copy.
 */
function ProjectText({ id, project }: { id: FeaturedId; project: Featured }) {
  return (
    <div>
      <SectionTitle id={id}>{project.name}</SectionTitle>
      <p className="mt-1.5 text-sm text-gold">{project.status}</p>
      <p className="mt-4 max-w-[36rem] text-lg leading-relaxed">{project.text}</p>
      <p className="mt-2 text-muted">{project.stack}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        {project.links.map((link) => (
          <ExternalLink key={link.href} href={link.href}>
            {link.label}
          </ExternalLink>
        ))}
      </div>
    </div>
  );
}
