import { links } from "../content";
import { CodeIcon, GiftIcon, ResearchIcon, ServerIcon } from "../components/Icons";
import { PageTitle, SectionTitle, type Go, type PageProps } from "./shared";

const nowIcons = [ResearchIcon, GiftIcon, CodeIcon, ServerIcon];

export function About({ t, headingRef, go }: PageProps & { go: Go }) {
  const a = t.about;

  return (
    <>
      <header className="max-w-[52rem]">
        <PageTitle headingRef={headingRef}>
          {a.title}
        </PageTitle>
        <p className="mt-5 max-w-[40rem] text-lg leading-relaxed">{a.lead}</p>
        <p className="mt-3 max-w-[40rem] text-lg leading-relaxed text-muted">{a.body}</p>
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
            className="link inline-flex min-h-11 items-center"
          >
            {a.secondary}
          </a>
        </div>
      </header>

      <section aria-labelledby="now" className="mt-20">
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
    </>
  );
}
