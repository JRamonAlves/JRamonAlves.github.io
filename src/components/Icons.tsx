/**
 * Line icons drawn for this site on a 24 by 24 grid, in the current text color.
 *
 * @remarks
 * Icons are decorative: they are hidden from assistive technology, so the text beside each one
 * must carry the meaning on its own.
 *
 * @packageDocumentation
 */

import type { ReactNode, SVGProps } from "react";

/** Props of every icon: any SVG attribute, such as `width`, `height` or `className`. */
export type IconProps = SVGProps<SVGSVGElement>;

/** A component that draws one icon. */
export type Icon = (props: IconProps) => ReactNode;

/**
 * The shared frame of every icon: 20 pixels, 1.7 pixel stroke, rounded ends.
 *
 * @param props - SVG attributes, which override the defaults, and the icon's shapes as children.
 */
function IconBase({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

/** An envelope, for email. */
export function MailIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </IconBase>
  );
}

/** A map pin, for location. */
export function PinIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </IconBase>
  );
}

/** Angle brackets, for code and GitHub. */
export function CodeIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m8.5 7.5-4.5 4.5 4.5 4.5M15.5 7.5l4.5 4.5-4.5 4.5" />
    </IconBase>
  );
}

/** A profile badge, for LinkedIn. */
export function ProfileIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
      <path d="M8 10.5V16.5M12 16.5v-6M12 13.2a2.6 2.6 0 0 1 5 0v3.3" />
      <circle cx="8" cy="7.6" r=".4" fill="currentColor" />
    </IconBase>
  );
}

/** Two stacked sheets, for copying. */
export function CopyIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="8.5" y="8.5" width="12" height="12" rx="2" />
      <path d="M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3" />
    </IconBase>
  );
}

/** A check mark, for a finished action. */
export function CheckIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </IconBase>
  );
}

/** An arrow pointing up and right, for links that leave the site. */
export function OutIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M8 16 16 8M9.5 8H16v6.5" />
    </IconBase>
  );
}

/** A downward chevron, for something that opens. Rotate it to show the open state. */
export function ChevronIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m6.5 9.5 5.5 5.5 5.5-5.5" />
    </IconBase>
  );
}

/** A magnifying glass with a plus, for research. */
export function ResearchIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="m15 15 5 5M8 10.5h5M10.5 8v5" />
    </IconBase>
  );
}

/** A wrapped gift, for Mimo Secreto. */
export function GiftIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3.5" y="8.5" width="17" height="4" rx="1" />
      <path d="M5 12.5v7.5h14v-7.5M12 8.5V20M12 8.5S10.5 4 8 4.5 7 8.5 12 8.5ZM12 8.5S13.5 4 16 4.5s1 4-4 4Z" />
    </IconBase>
  );
}

/** Two rack units, for the home server. */
export function ServerIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3.5" y="4" width="17" height="7" rx="1.5" />
      <rect x="3.5" y="13" width="17" height="7" rx="1.5" />
      <path d="M7.5 7.5h.01M7.5 16.5h.01" strokeWidth="2.4" />
    </IconBase>
  );
}
