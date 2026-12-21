/**
 * The two heading levels used across the tabs, so every tab shares one type scale.
 *
 * @packageDocumentation
 */

import type { ReactNode, RefObject } from "react";

/** Props of {@link PageTitle}. */
export interface PageTitleProps {
  /** Ref from `useTabRoute`, which focuses this heading after a tab change. */
  headingRef: RefObject<HTMLHeadingElement | null>;
  /** Heading text. */
  children: ReactNode;
}

/**
 * The one `h1` of the visible tab.
 *
 * @remarks
 * It can take focus from script (`tabIndex={-1}`) but stays out of the tab order. After a tab
 * change, focus lands here, so keyboard and screen-reader users start at the new content.
 */
export function PageTitle({ headingRef, children }: PageTitleProps) {
  return (
    <h1
      ref={headingRef}
      tabIndex={-1}
      className="text-[clamp(2rem,1.3rem+2vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.01em] text-balance outline-none"
    >
      {children}
    </h1>
  );
}

/** Props of {@link SectionTitle}. */
export interface SectionTitleProps {
  /** Id for `aria-labelledby` on the section it names. */
  id?: string;
  /** Heading text. */
  children: ReactNode;
}

/** An `h2`: section titles and featured project names. */
export function SectionTitle({ id, children }: SectionTitleProps) {
  return (
    <h2 id={id} className="text-2xl leading-tight font-semibold text-balance sm:text-[28px]">
      {children}
    </h2>
  );
}
