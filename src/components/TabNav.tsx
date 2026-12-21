/**
 * The tab bar of the main panel.
 *
 * @packageDocumentation
 */

import type { SiteCopy, TabId } from "../content";
import { TABS } from "../lib/tabs";
import { TabLink } from "./TabLink";

/** Props of {@link TabNav}. */
export interface TabNavProps {
  /** Copy in the current language. */
  t: SiteCopy;
  /** The tab on screen, marked as the current page. */
  tab: TabId;
  /**
   * Opens a tab.
   *
   * @param tab - The tab the visitor picked.
   */
  go: (tab: TabId) => void;
}

/**
 * Links to the four tabs: a bar fixed to the bottom of small screens, within thumb reach, and the
 * top right corner of the panel on wide ones.
 */
export function TabNav({ t, tab, go }: TabNavProps) {
  return (
    <nav
      aria-label={t.sectionsLabel}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-raised/90 backdrop-blur-md lg:absolute lg:inset-x-auto lg:top-0 lg:right-0 lg:bottom-auto lg:rounded-bl-[20px] lg:border-t-0 lg:border-b lg:border-l lg:bg-raised"
    >
      <ul className="mx-auto flex max-w-lg justify-around lg:gap-2 lg:px-6">
        {TABS.map((id) => (
          <li key={id}>
            <TabLink
              to={id}
              go={go}
              current={tab === id}
              className="flex min-h-14 items-center px-3 text-[15px] text-muted transition-colors hover:text-text aria-[current=page]:text-gold sm:text-base lg:min-h-16 lg:px-4"
            >
              {t.tabs[id]}
            </TabLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
