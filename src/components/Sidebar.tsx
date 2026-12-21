/**
 * The profile card: photo, name, contacts and the language switch.
 *
 * @packageDocumentation
 */

import { useId, useState, type ReactNode } from "react";
import photo from "../assets/ramon.webp";
import { links, type Lang, type SiteCopy } from "../content";
import { LANG_TAGS, otherLang } from "../lib/lang";
import { CopyButton, ProfileLinks } from "./Buttons";
import { ChevronIcon, MailIcon, PinIcon, type Icon } from "./Icons";

/** Props of {@link Sidebar}. */
export interface SidebarProps {
  /** Copy in the current language. */
  t: SiteCopy;
  /** The current language. */
  lang: Lang;
  /**
   * Switches the site language.
   *
   * @param lang - The language to switch to.
   */
  onLang: (lang: Lang) => void;
}

/**
 * The profile card beside the main panel.
 *
 * @remarks
 * On wide screens it stays in view while the panel scrolls. On small screens it sits above the
 * panel with its contacts folded behind a toggle, so the content starts higher.
 */
export function Sidebar({ t, lang, onLang }: SidebarProps) {
  const [open, setOpen] = useState(false);
  const contactsId = useId();
  const next = otherLang(lang);

  return (
    <aside className="relative rounded-[20px] border border-line bg-panel p-4 sm:p-6 lg:sticky lg:top-6 lg:self-start lg:p-7">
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
        aria-controls={contactsId}
        onClick={() => setOpen((value) => !value)}
        className="absolute top-0 right-0 flex min-h-11 items-center gap-1.5 rounded-tr-[20px] rounded-bl-[14px] border-b border-l border-line bg-raised px-3 text-sm text-gold lg:hidden"
      >
        <span className="max-sm:sr-only">{open ? t.sidebar.hideContacts : t.sidebar.showContacts}</span>
        <ChevronIcon className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      <div id={contactsId} className={`${open ? "block" : "hidden"} lg:block`}>
        <hr className="my-5 border-line lg:my-7" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
          <ContactItem icon={MailIcon} label={t.sidebar.email}>
            <a href={`mailto:${links.email}`} className="link block truncate text-[15px]">
              {links.email}
            </a>
            <CopyButton
              text={links.email}
              label={t.sidebar.copy}
              copiedLabel={t.sidebar.copied}
              iconSize={16}
              className="mt-1 inline-flex min-h-8 items-center gap-1.5 text-sm text-muted hover:text-text"
            />
          </ContactItem>
          <ContactItem icon={PinIcon} label={t.sidebar.location}>
            <p className="text-[15px]">{t.location}</p>
          </ContactItem>
        </ul>

        <hr className="my-5 border-line lg:my-7" />
        <ProfileLinks fill />
      </div>

      <hr className="my-5 border-line lg:my-7" />
      <button type="button" lang={LANG_TAGS[next]} onClick={() => onLang(next)} className="out-button w-full justify-center text-[15px]">
        {t.switchTo}
      </button>
    </aside>
  );
}

/** Props of {@link ContactItem}. */
interface ContactItemProps {
  /** Icon in the square badge. */
  icon: Icon;
  /** Small label above the value. */
  label: string;
  /** The value, and any action on it. */
  children: ReactNode;
}

/** One line of the contact list: an icon badge, a label and the value. */
function ContactItem({ icon: Icon, label, children }: ContactItemProps) {
  return (
    <li className="flex items-start gap-3.5">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-raised text-gold">
        <Icon />
      </span>
      <div className="min-w-0">
        <p className="text-sm text-muted">{label}</p>
        {children}
      </div>
    </li>
  );
}
