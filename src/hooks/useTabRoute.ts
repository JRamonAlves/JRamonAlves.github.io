/**
 * Tab navigation through the URL hash.
 *
 * @packageDocumentation
 */

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import type { TabId } from "../content";
import { tabFromHash } from "../lib/tabs";

/** What {@link useTabRoute} returns. */
export interface TabRoute {
  /** The tab on screen. */
  tab: TabId;
  /**
   * Opens a tab and moves keyboard focus to its heading.
   *
   * @param tab - The tab to open.
   */
  go: (tab: TabId) => void;
  /** Attach to the visible tab's `h1`; it receives focus after {@link TabRoute.go}. */
  headingRef: RefObject<HTMLHeadingElement | null>;
}

/**
 * Keeps the visible tab in the URL hash.
 *
 * @remarks
 * - Each tab is a history entry, so the browser's back and forward buttons move between tabs and
 *   a link like `/#projects` opens that tab.
 * - Each tab remembers its scroll position and returns to it.
 * - After {@link TabRoute.go}, focus moves to the new heading, so keyboard and screen-reader
 *   users land on the content they asked for. Back and forward leave focus alone.
 * - A hash that names no tab, like the skip link's `#main`, keeps the current tab.
 *
 * @returns The current tab, a way to change it and the ref for its heading.
 */
export function useTabRoute(): TabRoute {
  const [tab, setTab] = useState<TabId>(() => tabFromHash(window.location.hash));
  const current = useRef(tab);
  const scrollByTab = useRef<Partial<Record<TabId, number>>>({});
  const focusNext = useRef(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    function onHashChange() {
      const next = tabFromHash(window.location.hash, current.current);
      if (next === current.current) return;
      scrollByTab.current[current.current] = window.scrollY;
      current.current = next;
      setTab(next);
    }
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Before paint, so the new tab never flashes at the old tab's scroll position.
  useLayoutEffect(() => {
    window.scrollTo({ top: scrollByTab.current[tab] ?? 0, behavior: "instant" });
    if (focusNext.current) {
      headingRef.current?.focus({ preventScroll: true });
      focusNext.current = false;
    }
  }, [tab]);

  const go = useCallback((next: TabId) => {
    if (next === current.current) {
      headingRef.current?.focus();
      return;
    }
    focusNext.current = true;
    window.location.hash = next;
  }, []);

  return { tab, go, headingRef };
}
