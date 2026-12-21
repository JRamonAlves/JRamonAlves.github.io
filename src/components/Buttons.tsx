/**
 * Buttons and button-styled links shared by several tabs.
 *
 * @packageDocumentation
 */

import type { ReactNode } from "react";
import { links } from "../content";
import { useCopy } from "../hooks/useCopy";
import { CheckIcon, CodeIcon, CopyIcon, OutIcon, ProfileIcon } from "./Icons";

/** Props of {@link ExternalLink}. */
export interface ExternalLinkProps {
  /** Absolute address outside the site. */
  href: string;
  /** Link text. */
  children: ReactNode;
}

/** A button-styled link that leaves the site, marked with an outward arrow. */
export function ExternalLink({ href, children }: ExternalLinkProps) {
  return (
    <a href={href} className="out-button text-[15px]">
      {children}
      <OutIcon width={16} height={16} />
    </a>
  );
}

/** Props of {@link ProfileLinks}. */
export interface ProfileLinksProps {
  /** Stretch both buttons to share the row equally. */
  fill?: boolean;
}

/**
 * Buttons to my GitHub and LinkedIn profiles.
 *
 * @remarks
 * `rel="me"` tells those sites, and anything that reads the page, that the profiles and this site
 * belong to the same person.
 */
export function ProfileLinks({ fill = false }: ProfileLinksProps) {
  const button = `out-button text-[15px] ${fill ? "flex-1 justify-center" : ""}`;
  return (
    <div className="flex flex-wrap gap-3">
      <a href={links.github} className={button} rel="me">
        <CodeIcon /> GitHub
      </a>
      <a href={links.linkedin} className={button} rel="me">
        <ProfileIcon /> LinkedIn
      </a>
    </div>
  );
}

/** Props of {@link CopyButton}. */
export interface CopyButtonProps {
  /** Text to put on the clipboard. */
  text: string;
  /** Label before copying. */
  label: string;
  /** Label for a short while after copying. */
  copiedLabel: string;
  /** Classes for the button; the two call sites use different weights. */
  className: string;
  /** Icon size in pixels. Defaults to 17. */
  iconSize?: number;
}

/**
 * A button that copies text and confirms it in place.
 *
 * @remarks
 * The label sits in a polite live region, so screen readers announce the confirmation without
 * interrupting.
 */
export function CopyButton({ text, label, copiedLabel, className, iconSize = 17 }: CopyButtonProps) {
  const { copied, copy } = useCopy();
  const Icon = copied ? CheckIcon : CopyIcon;
  return (
    <button type="button" onClick={() => void copy(text)} className={className}>
      <Icon width={iconSize} height={iconSize} />
      <span aria-live="polite">{copied ? copiedLabel : label}</span>
    </button>
  );
}
