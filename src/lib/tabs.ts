/**
 * The tab list and how a URL hash maps to a tab.
 *
 * @packageDocumentation
 */

import type { TabId } from "../content";

/** Every tab, in navigation order. The first one is the home page. */
export const TABS = ["about", "resume", "projects", "contact"] as const satisfies readonly TabId[];

/** The tab shown when the URL has no hash. */
export const HOME_TAB: TabId = TABS[0];

/**
 * Checks whether a string names a tab.
 *
 * @param value - Any string, such as a hash without its `#`.
 * @returns `true` when `value` is a {@link TabId}.
 */
export function isTab(value: string): value is TabId {
  return (TABS as readonly string[]).includes(value);
}

/**
 * Reads the tab a URL hash points at.
 *
 * @remarks
 * A hash that names no tab, like the skip link's `#main`, is an in-page jump rather than a
 * navigation, so it keeps the current tab instead of sending the visitor home.
 *
 * @param hash - `location.hash`, with or without the leading `#`.
 * @param current - The tab to keep when the hash names no tab. Defaults to {@link HOME_TAB}.
 * @returns The tab to show.
 *
 * @example
 * ```ts
 * tabFromHash("#resume");          // "resume"
 * tabFromHash("");                 // "about"
 * tabFromHash("#main", "contact"); // "contact"
 * ```
 */
export function tabFromHash(hash: string, current: TabId = HOME_TAB): TabId {
  const value = hash.replace(/^#/, "");
  if (value === "") return HOME_TAB;
  return isTab(value) ? value : current;
}
