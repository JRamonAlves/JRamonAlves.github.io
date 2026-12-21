import { useId, useState } from "react";
import photo from "../assets/ramon.webp";
import { links, type Copy, type Lang } from "../content";
import { CheckIcon, ChevronIcon, CodeIcon, CopyIcon, MailIcon, PinIcon, ProfileIcon } from "./Icons";
import { useCopy } from "./useCopy";

type Props = { t: Copy; lang: Lang; onLang: (lang: Lang) => void };

export function Sidebar({ t, lang, onLang }: Props) {
  const [open, setOpen] = useState(false);
  const listId = useId();
  const { copied, copy } = useCopy();

  return (
    <aside className="relative rounded-[20px] border border-line bg-panel p-4 sm:p-6 lg:sticky lg:top-6 lg:p-7">
      <div className="flex flex-wrap items-center gap-4 pr-10 lg:flex-col lg:flex-nowrap lg:items-stretch lg:gap-6 lg:pr-0">
        <img
          src={photo}
          alt="José Ramon Severo Alves"
          width={320}
          height={320}
          className="size-20 shrink-0 rounded-2xl bg-raised object-cover sm:size-24 lg:mx-auto lg:size-40 lg:rounded-3xl"
        />
        <div className="min-w-[140px] flex-1 lg:text-center">
          <p className="text-xl leading-tight font-semibold text-balance [overflow-wrap:anywhere] sm:text-2xl">José Ramon Severo Alves</p>
          <p className="mt-2 inline-block max-w-full rounded-lg bg-raised px-3 py-1 text-sm text-muted">{t.role}</p>
        </div>
      </div>

      <button
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
        className="absolute top-0 right-0 flex min-h-11 items-center gap-1.5 rounded-tr-[20px] rounded-bl-[14px] border-b border-l border-line bg-raised px-3 text-sm text-gold lg:hidden"
      >
        <span className="max-sm:sr-only">{open ? t.sidebar.hideContacts : t.sidebar.showContacts}</span>
        <ChevronIcon className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      <div id={listId} className={`${open ? "block" : "hidden"} lg:block`}>
        <hr className="my-5 border-line lg:my-7" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
          <li className="flex items-start gap-3.5">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-raised text-gold">
              <MailIcon />
            </span>
            <div className="min-w-0">
              <p className="text-sm text-muted">{t.sidebar.email}</p>
              <a href={`mailto:${links.email}`} className="link block truncate text-[15px]">
                {links.email}
              </a>
              <button
                type="button"
                onClick={() => copy(links.email)}
                className="mt-1 inline-flex min-h-8 items-center gap-1.5 text-sm text-muted hover:text-text"
              >
                {copied ? <CheckIcon width={16} height={16} /> : <CopyIcon width={16} height={16} />}
                <span aria-live="polite">{copied ? t.sidebar.copied : t.sidebar.copy}</span>
              </button>
            </div>
          </li>
          <li className="flex items-start gap-3.5">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-raised text-gold">
              <PinIcon />
            </span>
            <div>
              <p className="text-sm text-muted">{t.sidebar.location}</p>
              <p className="text-[15px]">{t.location}</p>
            </div>
          </li>
        </ul>

        <hr className="my-5 border-line lg:my-7" />

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <a href={links.github} className="inline-flex min-h-11 items-center gap-2 text-muted hover:text-text" rel="me">
            <CodeIcon /> GitHub
          </a>
          <a href={links.linkedin} className="inline-flex min-h-11 items-center gap-2 text-muted hover:text-text" rel="me">
            <ProfileIcon /> LinkedIn
          </a>
        </div>
      </div>

      <hr className="my-5 border-line lg:my-7" />
      <button
        type="button"
        lang={lang === "en" ? "pt-BR" : "en"}
        onClick={() => onLang(lang === "en" ? "pt" : "en")}
        className="inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-line px-4 text-[15px] hover:border-gold hover:text-gold"
      >
        {t.switchTo}
      </button>
    </aside>
  );
}
