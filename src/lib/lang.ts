/**
 * Choosing, saving and labelling the site language.
 *
 * @packageDocumentation
 */

import type { Lang } from "../content";

/** `localStorage` key that remembers the visitor's language choice. */
export const LANG_STORAGE_KEY = "jr-lang";

/** BCP 47 tag of each language, for the `lang` attribute. */
export const LANG_TAGS: Readonly<Record<Lang, string>> = { en: "en", pt: "pt-BR" };

/**
 * Checks whether a value names a site language.
 *
 * @param value - Any value, such as what storage returned.
 * @returns `true` when `value` is a {@link Lang}.
 */
export function isLang(value: unknown): value is Lang {
  return value === "en" || value === "pt";
}

/**
 * Returns the language the switch button leads to.
 *
 * @param lang - The current language.
 * @returns The other language.
 */
export function otherLang(lang: Lang): Lang {
  return lang === "en" ? "pt" : "en";
}

/**
 * Picks the language for a visit.
 *
 * @param saved - The visitor's earlier choice, if any.
 * @param preferred - The browser's languages in order of preference, as in `navigator.languages`.
 * @returns The saved choice if valid; otherwise Portuguese when the first preferred language is
 * Portuguese; otherwise English.
 */
export function detectLang(saved: string | null, preferred: readonly string[]): Lang {
  if (isLang(saved)) return saved;
  return preferred[0]?.toLowerCase().startsWith("pt") ? "pt" : "en";
}

/**
 * Reads the saved language choice.
 *
 * @param storage - Where the choice lives. Defaults to `window.localStorage`.
 * @returns The stored value, or `null` when there is none or storage is blocked.
 */
export function readSavedLang(storage: () => Storage = () => window.localStorage): string | null {
  try {
    return storage().getItem(LANG_STORAGE_KEY);
  } catch {
    // Private modes and strict settings can block storage. The browser language still applies.
    return null;
  }
}

/**
 * Saves the language choice for the next visit.
 *
 * @param lang - The language to remember.
 * @param storage - Where to keep it. Defaults to `window.localStorage`.
 * @returns `true` when saved; `false` when storage is blocked, in which case the choice still
 * applies for this visit.
 */
export function saveLang(lang: Lang, storage: () => Storage = () => window.localStorage): boolean {
  try {
    storage().setItem(LANG_STORAGE_KEY, lang);
    return true;
  } catch {
    return false;
  }
}
