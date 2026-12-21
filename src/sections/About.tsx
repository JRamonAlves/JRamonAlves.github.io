import mimoEn from "../assets/mimo-en.webp";
import mimoPt from "../assets/mimo-pt.webp";
import { links, type Lang } from "../content";
import { GiftIcon, PulseIcon, ResearchIcon, ServerIcon } from "../components/Icons";
import { PageTitle, SectionTitle, type Go, type PageProps } from "./shared";

const nowIcons = [ResearchIcon, PulseIcon, GiftIcon, ServerIcon];

export function About({ t, lang, headingRef, go }: PageProps & { lang: Lang; go: Go }) {
  const a = t.about;

  return (
    <>
      <header className="max-w-[52rem]">
        <PageTitle headingRef={headingRef} className="text-[clamp(2rem,1.25rem+2.3vw,3.1rem)] leading-[1.08] tracking-[-0.015em]">
          {a.title}
        </PageTitle>
        <p className="mt-6 max-w-[40rem] text-lg leading-relaxed sm:text-xl">{a.lead}</p>
        <p className="mt-3 max-w-[40rem] leading-relaxed text-muted sm:text-lg">{a.body}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a className="ts-button" href={`mailto:${links.email}`}>
            <span>{a.primary}</span>
          </a>
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              go("projects");
            }}
            className="link inline-flex min-h-11 items-center text-lg"
          >
            {a.secondary}
          </a>
        </div>
      </header>

      {/* The same screenshot opens the Projects tab, so the work carries over. */}
      <a
        href="#projects"
        onClick={(e) => {
          e.preventDefault();
          go("projects");
        }}
        className="group mt-14 block overflow-hidden rounded-2xl border border-line bg-ink transition-colors hover:border-gold"
      >
        <img
          src={lang === "pt" ? mimoPt : mimoEn}
          alt=""
          width={1280}
          height={560}
          className="block aspect-[16/6] w-full object-cover object-top opacity-90 transition-opacity group-hover:opacity-100"
        />
        <span className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-line px-5 py-4">
          <span>
            <span className="font-semibold">Mimo Secreto</span>
            <span className="text-muted"> · {a.featured}</span>
          </span>
          <span className="text-gold underline-offset-4 group-hover:underline">{a.featuredAction}</span>
        </span>
      </a>

      <section aria-labelledby="now" className="mt-20 sm:mt-24">
        <SectionTitle id="now">{a.nowTitle}</SectionTitle>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {a.now.map((item, i) => {
            const Icon = nowIcons[i] ?? ResearchIcon;
            return (
              <li key={item.name} className="flex gap-4 rounded-2xl border border-line bg-raised p-5 sm:p-6">
                <span className="mt-0.5 grid size-11 shrink-0 place-items-center rounded-xl bg-gold-soft text-gold">
                  <Icon width={22} height={22} />
                </span>
                <div>
                  <h3 className="text-lg leading-snug font-semibold">{item.name}</h3>
                  <p className="mt-0.5 text-sm text-gold">{item.where}</p>
                  <p className="mt-2.5 leading-relaxed text-muted">{item.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="flow" className="mt-20 sm:mt-24">
        <SectionTitle id="flow">{a.flowTitle}</SectionTitle>
        <p className="mt-3 max-w-[40rem] text-lg text-muted">{a.flowIntro}</p>
        <ol className="relative mt-8 grid gap-7 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
          {a.flow.map((s) => (
            <li key={s.step} className="relative border-t-2 border-line pt-5 first:border-gold">
              <span aria-hidden="true" className="absolute -top-[7px] left-0 size-3 rounded-full bg-gold" />
              <h3 className="text-lg font-semibold">{s.step}</h3>
              <p className="mt-1.5 leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 max-w-[44rem] text-xl leading-snug text-balance sm:text-2xl">{a.flowEvidence}</p>
      </section>
    </>
  );
}
