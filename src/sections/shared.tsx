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
    <h1 ref={headingRef} tabIndex={-1} className={`font-semibold text-balance outline-none ${className}`}>
      {children}
    </h1>
  );
}

export function SectionTitle({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2 id={id} className="text-2xl font-semibold text-balance sm:text-[28px]">
      {children}
    </h2>
  );
}
