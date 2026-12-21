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
    "mt-2 block w-full rounded-xl border border-line bg-ink px-4 py-3 text-base text-text placeholder:text-muted/70 focus:border-gold focus:outline-none";

  return (
    <>
      <PageTitle headingRef={headingRef} className="text-[clamp(2.4rem,1.4rem+4vw,4.5rem)] leading-[1.02] tracking-[-0.02em]">
        {c.title}
      </PageTitle>
      <p className="mt-5 max-w-[38rem] text-lg leading-relaxed text-muted sm:text-xl">{c.lead}</p>

      <section aria-label={c.emailLabel} className="mt-10 border-y border-line py-8">
        <p className="text-muted">{c.emailLabel}</p>
        <div className="mt-1 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={`mailto:${links.email}`} className="link text-[clamp(1.25rem,0.7rem+2.6vw,2.4rem)] font-semibold break-all">
            {links.email}
          </a>
          <button
            type="button"
            onClick={() => copy(links.email)}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line px-4 text-muted hover:border-gold hover:text-gold"
          >
            {copied ? <CheckIcon width={18} height={18} /> : <CopyIcon width={18} height={18} />}
            <span aria-live="polite">{copied ? t.sidebar.copied : t.sidebar.copy}</span>
          </button>
        </div>
        <p className="mt-6 text-muted">{c.elsewhere}</p>
        <div className="mt-1 flex flex-wrap gap-x-6">
          <a href={links.linkedin} className="link inline-flex min-h-11 items-center gap-2 text-lg">
            <ProfileIcon /> LinkedIn
          </a>
          <a href={links.github} className="link inline-flex min-h-11 items-center gap-2 text-lg">
            <CodeIcon /> GitHub
          </a>
        </div>
      </section>

      <section aria-labelledby="write" className="mt-12 max-w-[40rem]">
        <h2 id="write" className="text-2xl font-semibold">
          {c.formTitle}
        </h2>
        <p className="mt-2 text-muted">{c.formNote}</p>
        <form onSubmit={openMail} className="mt-6 grid gap-5">
          <label className="block">
            <span className="text-[15px]">{c.name}</span>
            <input className={field} name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="block">
            <span className="text-[15px]">{c.message}</span>
            <textarea className={`${field} min-h-36 resize-y`} name="message" required value={message} onChange={(e) => setMessage(e.target.value)} />
          </label>
          <div>
            <button type="submit" className="ts-button">
              <span>{c.send}</span>
            </button>
          </div>
        </form>
      </section>
    </>
  );
}
