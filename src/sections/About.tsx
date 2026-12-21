/**
 * The About tab, the home page.
 *
 * @packageDocumentation
 */

import { PageTitle, SectionTitle } from "../components/Headings";
import { CodeIcon, GiftIcon, ResearchIcon, ServerIcon, type Icon } from "../components/Icons";
import { TabLink } from "../components/TabLink";
import { links, type NowId, type TabId } from "../content";
import type { PageProps } from "./types";

/** The icon of each "What I'm doing" card. */
const NOW_ICONS: Readonly<Record<NowId, Icon>> = {
  research: ResearchIcon,
  mimo: GiftIcon,
  goanime: CodeIcon,
  server: ServerIcon,
};

/** Props of {@link About}. */
export interface AboutProps extends PageProps {
  /**
   * Opens another tab, for the link to the projects.
   *
   * @param tab - The tab to open.
   */
  go: (tab: TabId) => void;
}

/** Who I am in two paragraphs, a way to reach me, and what I am working on now. */
export function About({ t, headingRef, go }: AboutProps) {
  const a = t.about;

  return (
    <>
      <header className="max-w-[52rem]">
        <PageTitle headingRef={headingRef}>{a.title}</PageTitle>
        <p className="mt-5 max-w-[40rem] text-lg leading-relaxed">{a.lead}</p>
        <p className="mt-3 max-w-[40rem] text-lg leading-relaxed text-muted">{a.body}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a className="ts-button" href={`mailto:${links.email}`}>
            <span>{a.primary}</span>
          </a>
          <TabLink to="projects" go={go} className="link inline-flex min-h-11 items-center">
            {a.secondary}
          </TabLink>
        </div>
      </header>

      <section aria-labelledby="now" className="mt-20">
        <SectionTitle id="now">{a.nowTitle}</SectionTitle>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {a.now.map((item) => {
            const ItemIcon = NOW_ICONS[item.id];
            return (
              <li key={item.id} className="flex gap-4 rounded-2xl border border-line bg-raised p-5 sm:p-6">
                <span className="mt-0.5 grid size-11 shrink-0 place-items-center rounded-xl bg-gold-soft text-gold">
                  <ItemIcon width={22} height={22} />
                </span>
                <div>
                  <h3 className="text-lg leading-snug font-semibold">{item.name}</h3>
                  <p className="mt-0.5 text-sm text-gold">{item.where}</p>
                  <p className="mt-2.5 leading-relaxed text-muted">{item.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
