/**
 * The Contact tab.
 *
 * @packageDocumentation
 */

import { useState, type SubmitEvent } from "react";
import { CopyButton, ProfileLinks } from "../components/Buttons";
import { PageTitle } from "../components/Headings";
import { links } from "../content";
import { mailtoUrl } from "../lib/mailto";
import { openUrl } from "../lib/navigate";
import type { PageProps } from "./types";

/** Classes of the form fields. */
const FIELD =
  "mt-1.5 block w-full rounded-xl border border-line bg-ink px-3.5 py-2 text-[15px] text-text placeholder:text-muted/70 focus:border-gold focus:outline-none";

/**
 * My email and profiles on one side, a message form on the other.
 *
 * @remarks
 * The site has no backend, so the form drafts the message in the visitor's own email app rather
 * than sending it. The note beside the button says so.
 */
export function Contact({ t, headingRef }: PageProps) {
  const c = t.contact;
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function draftEmail(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    openUrl(mailtoUrl(links.email, { subject: c.subject(name.trim()), body: message }));
  }

  return (
    <>
      <PageTitle headingRef={headingRef}>{c.title}</PageTitle>
      <p className="mt-5 max-w-[40rem] text-lg leading-relaxed text-muted">{c.lead}</p>

      <div className="mt-8 grid gap-10 border-t border-line pt-8 lg:flex-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
        <section aria-label={c.emailLabel}>
          <p className="text-sm text-muted">{c.emailLabel}</p>
          <a href={`mailto:${links.email}`} className="link mt-1 block text-xl font-semibold break-all sm:text-2xl">
            {links.email}
          </a>
          <CopyButton text={links.email} label={t.sidebar.copy} copiedLabel={t.sidebar.copied} className="out-button mt-3 text-[15px]" />
          <p className="mt-7 mb-2 text-sm text-muted">{c.elsewhere}</p>
          <ProfileLinks />
        </section>

        {/* On wide screens the message box grows so this panel ends level with the profile card. */}
        <section aria-labelledby="write" className="flex flex-col">
          <h2 id="write" className="text-lg font-semibold">
            {c.formTitle}
          </h2>
          <form onSubmit={draftEmail} className="mt-3 flex flex-1 flex-col gap-3.5">
            <label className="block">
              <span className="text-sm">{c.name}</span>
              <input className={FIELD} name="name" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} />
            </label>
            <label className="flex flex-1 flex-col">
              <span className="text-sm">{c.message}</span>
              <textarea
                className={`${FIELD} min-h-20 flex-1 resize-y`}
                name="message"
                required
                value={message}
                onChange={(event) => setMessage(event.target.value)}
              />
            </label>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <button type="submit" className="ts-button">
                <span>{c.send}</span>
              </button>
              <p className="max-w-[16rem] text-sm leading-snug text-muted">{c.formNote}</p>
            </div>
          </form>
        </section>
      </div>
    </>
  );
}
