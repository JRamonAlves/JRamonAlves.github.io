import { useCallback, useEffect, useRef, useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { content, type Lang, type TabId } from "./content";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Projects } from "./sections/Projects";
import { Resume } from "./sections/Resume";

const TABS: readonly TabId[] = ["about", "resume", "projects", "contact"];
const LANG_KEY = "jr-lang";

function isTab(value: string): value is TabId {
  return (TABS as readonly string[]).includes(value);
}

function tabFromHash(): TabId {
  const value = window.location.hash.slice(1);
  return isTab(value) ? value : "about";
}

function initialLang(): Lang {
  try {
    const saved = window.localStorage.getItem(LANG_KEY);
    if (saved === "en" || saved === "pt") return saved;
  } catch {
    // Storage can be blocked; fall back to the browser language.
  }
  return navigator.language.toLowerCase().startsWith("pt") ? "pt" : "en";
}

export function App() {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [tab, setTab] = useState<TabId>(tabFromHash);
  const scrollByTab = useRef<Partial<Record<TabId, number>>>({});
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef(false);
  const t = content[lang];

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch {
      // The choice still applies for this visit.
    }
  }, [lang]);

  // Tabs live in the URL hash, so back and forward move between them.
  useEffect(() => {
    const onHash = () => {
      const next = tabFromHash();
      setTab((current) => {
        if (current !== next) scrollByTab.current[current] = window.scrollY;
        return next;
      });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Each tab returns to where the visitor left it.
  useEffect(() => {
    window.scrollTo({ top: scrollByTab.current[tab] ?? 0, behavior: "instant" });
    if (moveFocus.current) {
      headingRef.current?.focus({ preventScroll: true });
      moveFocus.current = false;
    }
  }, [tab]);

  const go = useCallback((next: TabId) => {
    moveFocus.current = true;
    if (window.location.hash !== `#${next}`) window.location.hash = next;
  }, []);

  return (
    <div className="mx-auto max-w-[1240px] px-3 pt-3 pb-28 sm:px-6 sm:pt-6 lg:grid lg:grid-cols-[300px_minmax(0,1fr)] lg:items-start lg:gap-6 lg:pb-10 xl:grid-cols-[320px_minmax(0,1fr)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
      >
        {lang === "pt" ? "Pular para o conteúdo" : "Skip to content"}
      </a>

      <Sidebar t={t} lang={lang} onLang={setLang} />

      <main id="main" className="relative mt-3 overflow-hidden rounded-[20px] border border-line bg-panel sm:mt-6 lg:mt-0">
        <nav
          aria-label={lang === "pt" ? "Seções" : "Sections"}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-raised/90 backdrop-blur-md lg:absolute lg:inset-x-auto lg:top-0 lg:right-0 lg:bottom-auto lg:rounded-bl-[20px] lg:border-t-0 lg:border-b lg:border-l lg:bg-raised"
        >
          <ul className="mx-auto flex max-w-lg justify-around lg:gap-2 lg:px-6">
            {TABS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={tab === id ? "page" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    go(id);
                  }}
                  className="flex min-h-14 items-center px-3 text-[15px] text-muted transition-colors hover:text-text aria-[current=page]:text-gold sm:text-base lg:min-h-16 lg:px-4"
                >
                  {t.tabs[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div key={tab} id={tab} className="page-enter px-5 pt-8 pb-10 sm:px-8 sm:pt-10 lg:px-10 lg:pt-24 xl:px-12">
          {tab === "about" && <About t={t} lang={lang} headingRef={headingRef} go={go} />}
          {tab === "resume" && <Resume t={t} headingRef={headingRef} />}
          {tab === "projects" && <Projects t={t} lang={lang} headingRef={headingRef} />}
          {tab === "contact" && <Contact t={t} headingRef={headingRef} />}
        </div>

        <footer className="border-t border-line px-5 py-6 text-sm text-muted sm:px-8 lg:px-10 xl:px-12">
          © 2026 José Ramon Severo Alves. {t.footer}
        </footer>
      </main>
    </div>
  );
}
