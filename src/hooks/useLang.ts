/**
 * The site language, remembered between visits.
 *
 * @packageDocumentation
 */

import { useEffect, useState } from "react";
import type { Lang } from "../content";
import { detectLang, LANG_TAGS, readSavedLang, saveLang } from "../lib/lang";

/**
 * Holds the site language.
 *
 * @remarks
 * The first visit follows the browser's preferred language. After that the visitor's choice is
 * saved and wins. Every change also updates the page's `lang` attribute, so screen readers
 * switch voices and the browser hyphenates correctly.
 *
 * @returns The current language and a setter, as with `useState`.
 */
export function useLang(): [Lang, (lang: Lang) => void] {
  const [lang, setLang] = useState<Lang>(() => detectLang(readSavedLang(), navigator.languages));

  useEffect(() => {
    document.documentElement.lang = LANG_TAGS[lang];
    saveLang(lang);
  }, [lang]);

  return [lang, setLang];
}
