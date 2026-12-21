/**
 * Props shared by the four tabs.
 *
 * @packageDocumentation
 */

import type { RefObject } from "react";
import type { SiteCopy } from "../content";

/** What every tab receives from the app shell. */
export interface PageProps {
  /** Copy in the current language. */
  t: SiteCopy;
  /** Ref for the tab's `h1`, which takes focus after a tab change. */
  headingRef: RefObject<HTMLHeadingElement | null>;
}
