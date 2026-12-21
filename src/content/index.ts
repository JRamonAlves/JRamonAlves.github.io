/**
 * The site's copy in both languages, its types and its shared links.
 *
 * @remarks
 * The words follow my GitHub profile README: its "About me" text, its projects and its closing
 * line. Resume entries, technologies and certificates come from my own career notes.
 *
 * @packageDocumentation
 */

import { en } from "./en";
import { pt } from "./pt";
import type { Lang, SiteCopy } from "./types";

export { links } from "./links";
export type * from "./types";

/**
 * The site's copy, by language.
 *
 * @example
 * ```ts
 * const t = content[lang];
 * t.tabs.resume; // "Resume" or "Currículo"
 * ```
 */
export const content: Readonly<Record<Lang, SiteCopy>> = { en, pt };
