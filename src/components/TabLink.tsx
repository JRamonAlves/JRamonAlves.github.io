/**
 * Links between tabs.
 *
 * @packageDocumentation
 */

import type { MouseEvent, ReactNode } from "react";
import type { TabId } from "../content";

/** Props of {@link TabLink}. */
export interface TabLinkProps {
  /** The tab to open. */
  to: TabId;
  /**
   * Opens a tab and moves focus to its heading; see `useTabRoute`.
   *
   * @param tab - The tab to open.
   */
  go: (tab: TabId) => void;
  /** Marks the link as the current page, for the navigation bar. */
  current?: boolean;
  /** Classes for the link. */
  className?: string;
  /** Link text. */
  children: ReactNode;
}

/**
 * Checks whether a click asks the browser for something other than following the link here, such
 * as opening it in a new tab or window.
 *
 * @param event - The click.
 * @returns `true` when a modifier key or a button other than the main one was used.
 */
export function isModifiedClick(event: MouseEvent): boolean {
  return event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
}

/**
 * A real link to `#tab`, so it can be opened in a new browser tab, copied or bookmarked.
 *
 * @remarks
 * A plain click goes through `go` instead of the browser, which also moves focus to the new
 * tab's heading. Clicks with a modifier key keep the browser's own behavior.
 */
export function TabLink({ to, go, current, className, children }: TabLinkProps) {
  return (
    <a
      href={`#${to}`}
      aria-current={current ? "page" : undefined}
      onClick={(event) => {
        if (isModifiedClick(event)) return;
        event.preventDefault();
        go(to);
      }}
      className={className}
    >
      {children}
    </a>
  );
}
