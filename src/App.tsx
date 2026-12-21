/**
 * The app shell: profile card, tab bar, the visible tab and the footer.
 *
 * @packageDocumentation
 */

import { Sidebar } from "./components/Sidebar";
import { TabNav } from "./components/TabNav";
import { content, type Lang, type SiteCopy, type TabId } from "./content";
import { useLang } from "./hooks/useLang";
import { useTabRoute, type TabRoute } from "./hooks/useTabRoute";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Projects } from "./sections/Projects";
import { Resume } from "./sections/Resume";

/**
 * The whole site, laid out like a vCard: the profile card on the left and a tabbed panel on the
 * right. On small screens the card sits on top and the tab bar moves to the bottom.
 */
export function App() {
  const [lang, setLang] = useLang();
  const { tab, go, headingRef } = useTabRoute();
  const t = content[lang];

  return (
    <div className="mx-auto max-w-[1240px] px-3 pt-3 pb-28 sm:px-6 sm:pt-6 lg:grid lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-6 lg:pb-6 xl:grid-cols-[320px_minmax(0,1fr)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
      >
        {t.skip}
      </a>

      <Sidebar t={t} lang={lang} onLang={setLang} />

      <main id="main" className="relative mt-3 flex flex-col overflow-hidden rounded-[20px] border border-line bg-panel sm:mt-6 lg:mt-0">
        <TabNav t={t} tab={tab} go={go} />

        {/* Keyed by tab so each one plays the enter animation. Contact stretches to the card's height. */}
        <div
          key={tab}
          id={tab}
          className={`page-enter px-5 pt-8 pb-10 sm:px-8 sm:pt-10 lg:px-10 lg:pt-20 xl:px-12 ${tab === "contact" ? "lg:flex lg:flex-1 lg:flex-col" : ""}`}
        >
          <TabPage tab={tab} t={t} lang={lang} go={go} headingRef={headingRef} />
        </div>

        <footer className="border-t border-line px-5 py-4 text-sm text-muted sm:px-8 lg:px-10 xl:px-12">
          © 2026 José Ramon Severo Alves. {t.footer}
        </footer>
      </main>
    </div>
  );
}

/** Props of {@link TabPage}. */
interface TabPageProps extends Pick<TabRoute, "go" | "headingRef"> {
  /** The tab to render. */
  tab: TabId;
  /** Copy in the current language. */
  t: SiteCopy;
  /** The current language. */
  lang: Lang;
}

/**
 * Renders one tab.
 *
 * @remarks
 * The `never` check makes adding a tab without a page a type error.
 */
function TabPage({ tab, t, lang, go, headingRef }: TabPageProps) {
  switch (tab) {
    case "about":
      return <About t={t} headingRef={headingRef} go={go} />;
    case "resume":
      return <Resume t={t} headingRef={headingRef} />;
    case "projects":
      return <Projects t={t} lang={lang} headingRef={headingRef} />;
    case "contact":
      return <Contact t={t} headingRef={headingRef} />;
    default:
      return tab satisfies never;
  }
}
