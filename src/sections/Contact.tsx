import { useState, type FormEvent } from "react";
import { CheckIcon, CodeIcon, CopyIcon, ProfileIcon } from "../components/Icons";
import { useCopy } from "../components/useCopy";
import { links } from "../content";
import { PageTitle, type PageProps } from "./shared";

export function Contact({ t, headingRef }: PageProps) {
  const c = t.contact;
  const { copied, copy } = useCopy();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function openMail(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams({ subject: c.subject(name.trim()), body: message });
    // URLSearchParams encodes spaces as "+", which mail apps show literally.
    window.location.href = `mailto:${links.email}?${params.toString().replace(/\+/g, "%20")}`;
  }

  const field =
    "mt-1.5 block w-full rounded-xl border border-line bg-ink px-3.5 py-2 text-[15px] text-text placeholder:text-muted/70 focus:border-gold focus:outline-none";

  return (
    <>
      <PageTitle headingRef={headingRef} className="text-[clamp(2rem,1.4rem+2vw,2.75rem)] leading-tight">
        {c.title}
      </PageTitle>
      <p className="mt-3 max-w-[38rem] leading-relaxed text-muted sm:text-lg">{c.lead}</p>

      <div className="mt-6 grid gap-10 border-t border-line pt-6 lg:flex-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
        <section aria-label={c.emailLabel}>
          <p className="text-sm text-muted">{c.emailLabel}</p>
          <a href={`mailto:${links.email}`} className="link mt-1 block text-xl font-semibold break-all sm:text-2xl">
            {links.email}
          </a>
          <button
            type="button"
            onClick={() => copy(links.email)}
            className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-xl border border-line px-3.5 text-[15px] text-muted hover:border-gold hover:text-gold"
          >
            {copied ? <CheckIcon width={17} height={17} /> : <CopyIcon width={17} height={17} />}
            <span aria-live="polite">{copied ? t.sidebar.copied : t.sidebar.copy}</span>
          </button>
          <p className="mt-7 text-sm text-muted">{c.elsewhere}</p>
          <div className="mt-2 flex flex-wrap gap-3">
            <a href={links.linkedin} className="out-button text-[15px]">
              <ProfileIcon /> LinkedIn
            </a>
            <a href={links.github} className="out-button text-[15px]">
              <CodeIcon /> GitHub
            </a>
          </div>
        </section>

        {/* On wide screens the message box grows so this panel ends level with the profile card. */}
        <section aria-labelledby="write" className="flex flex-col">
          <h2 id="write" className="text-xl font-semibold">
            {c.formTitle}
          </h2>
          <form onSubmit={openMail} className="mt-3 flex flex-1 flex-col gap-3.5">
            <label className="block">
              <span className="text-sm">{c.name}</span>
              <input className={field} name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label className="flex flex-1 flex-col">
              <span className="text-sm">{c.message}</span>
              <textarea className={`${field} min-h-20 flex-1 resize-y`} name="message" required value={message} onChange={(e) => setMessage(e.target.value)} />
            </label>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <button type="submit" className="ts-button text-base">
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
