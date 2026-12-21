import type { ReactNode, RefObject } from "react";
import type { Copy, TabId } from "../content";

export type PageProps = {
  t: Copy;
  headingRef: RefObject<HTMLHeadingElement | null>;
};

export type Go = (tab: TabId) => void;

/** The one h1 of the visible tab. It takes focus after a tab change so keyboard users land on it. */
export function PageTitle({ headingRef, children, className = "" }: { headingRef: PageProps["headingRef"]; children: ReactNode; className?: string }) {
  return (
    <h1 ref={headingRef} tabIndex={-1} className={`text-[clamp(2rem,1.3rem+2vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.01em] text-balance outline-none ${className}`}>
      {children}
    </h1>
  );
}

/** Size of every h2 on the site: section titles and featured project names. */
export const sectionTitleClass = "text-2xl leading-tight font-semibold text-balance sm:text-[28px]";

export function SectionTitle({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2 id={id} className={sectionTitleClass}>
      {children}
    </h2>
  );
}
