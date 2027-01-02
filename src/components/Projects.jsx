import { useLang } from '../i18n';
import Words from './Words';

const link = 'font-display text-sm font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-ink';

/* Filled square: it works today. Outlined square: still being built. */
function Status({ children, live }) {
  return (
    <p className="flex items-center gap-2 text-sm text-muted-strong">
      <span className={`h-2.5 w-2.5 flex-none border border-accent ${live ? 'bg-accent' : ''}`} aria-hidden="true" />
      {children}
    </p>
  );
}

export default function Projects() {
  const { t } = useLang();
  const p = t.projects;
  const f = p.featured;

  return (
    <section id="projects" className="relative px-6 py-28 md:px-12 md:py-40">
      <div className="relative z-20 mx-auto w-full max-w-6xl">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.08em] text-accent-ink">{p.label}</p>
        <h2 className="mt-6 max-w-2xl font-display text-[clamp(1.9rem,3.5vw,2.8rem)] font-bold leading-[1.12] tracking-tightest">
          <Words>{p.h2}</Words>
        </h2>
        <p className="mt-4 max-w-xl text-muted-strong">{p.intro}</p>

        <article className="mt-14 grid border border-line bg-page lg:grid-cols-[1fr_1.25fr]">
          <div className="order-last flex flex-col justify-center p-6 md:p-10 lg:order-none">
            <Status live>{f.status}</Status>
            <h3 className="mt-3 font-display text-2xl font-bold tracking-tightest md:text-3xl">{f.name}</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-strong">{f.text}</p>
            <code className="mt-6 block overflow-x-auto whitespace-nowrap bg-panel px-4 py-3 font-mono text-sm text-white">{f.command}</code>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
              <a href={f.href} className={link}>{f.link}</a>
              <a href={f.moreHref} className={link}>{f.more}</a>
            </p>
          </div>
          <img
            src="research/img/yogurtls-terminal.webp"
            alt={f.alt}
            width="1160"
            height="732"
            loading="lazy"
            className="h-full w-full bg-panel object-cover object-left-top"
          />
        </article>

        <ul className="mt-10 grid gap-x-12 border-t border-line bg-page md:grid-cols-2">
          {p.items.map((it, i) => (
            <li key={it.name} className="border-b border-line py-8">
              <Status live={i < 2}>{it.status}</Status>
              <h3 className="mt-2 font-display text-xl font-bold tracking-tightest">{it.name}</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-strong">{it.text}</p>
              {it.href && <a href={it.href} className={`mt-4 inline-block ${link}`}>{it.cta}</a>}
            </li>
          ))}
        </ul>

        <p className="mt-8 flex flex-wrap gap-x-4 gap-y-2 bg-page py-2 text-sm text-muted-strong">
          {p.work}
          <a href={p.workHref} className={`${link} text-ink`}>{p.workCta}</a>
        </p>
      </div>
    </section>
  );
}
