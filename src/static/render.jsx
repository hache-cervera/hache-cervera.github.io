// Build-time render of the home content as plain HTML (English at /, Spanish at /es/).
// scripts/prerender.mjs puts it inside #root, so crawlers, link previews and
// visitors without JavaScript get the real text. React replaces it on mount.
import { renderToStaticMarkup } from 'react-dom/server';
import { translations } from '../i18n';

const H2 = ({ children }) => <h2 className="font-display text-3xl font-bold">{children}</h2>;
const H3 = ({ children }) => <h3 className="font-display text-xl font-bold">{children}</h3>;

function Section({ id, children }) {
  return (
    <section id={id} className="px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

function StaticHome({ t }) {
  const { hero, now, research, projects, about, contact, nav } = t;
  return (
    <main className="relative">
      <section id="hero" className="relative flex min-h-screen flex-col justify-center px-6 pb-24 pt-32 md:px-12 md:pt-24">
        <div className="mx-auto w-full max-w-6xl">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.08em] text-accent-ink">{hero.kicker}</p>
          <h1 className="mt-6 font-display text-[clamp(2rem,4.6vw,4.3rem)] font-bold leading-[1.08] tracking-tightest">
            <span className="block">{hero.h1a}</span>
            <span className="block">{hero.h1b}</span>
            <span className="block pb-2 text-accent-ink">{hero.h1c}</span>
          </h1>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted-strong">{hero.sub}</p>
          <p className="mt-10 flex flex-wrap gap-4 font-display font-semibold">
            <a href={research.allHref}>{nav.research}</a>
            <a href={projects.workHref}>{projects.workCta}</a>
          </p>
          <p className="mt-12 font-display text-sm font-semibold">{now.label}, {now.date}</p>
          <ul className="mt-2 max-w-xl text-sm text-muted-strong">
            {now.items.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </div>
      </section>

      <Section id="research">
        <H2>{research.h2}</H2>
        <p className="mt-4 text-muted-strong">{research.intro}</p>
        <article className="mt-6">
          <H3><a href={research.featured.href}>{research.featured.title}</a></H3>
          <p className="text-muted-strong">{research.featured.text}</p>
        </article>
        {research.items.map((it) => (
          <article key={it.href} className="mt-6">
            <H3><a href={it.href}>{it.title}</a></H3>
            <p className="text-muted-strong">{it.stat} {it.statLabel}.</p>
          </article>
        ))}
      </Section>

      <Section id="projects">
        <H2>{projects.h2}</H2>
        <p className="mt-4 text-muted-strong">{projects.intro}</p>
        {[projects.featured, ...projects.items].map((it) => (
          <article key={it.name} className="mt-6">
            <H3>{it.href ? <a href={it.href}>{it.name}</a> : it.name}</H3>
            <p className="text-muted-strong">{it.status}. {it.text}</p>
          </article>
        ))}
        <p className="mt-6">{projects.work} <a href={projects.workHref}>{projects.workCta}</a></p>
      </Section>

      <Section id="about">
        <H2>{about.h2a} {about.h2b} {about.h2c}</H2>
        <p className="mt-6 max-w-2xl">{about.p1}</p>
        <p className="mt-4 max-w-2xl">{about.p2}</p>
        <ul className="mt-6 text-muted-strong">
          {about.path.map((s) => <li key={s.what}>{s.when}: {s.what}. {s.detail}</li>)}
          {about.facts.map((f) => <li key={f.k}>{f.k}: {f.v}</li>)}
        </ul>
      </Section>

      <Section id="contact">
        <H2>{contact.h2}</H2>
        <p className="mt-4">{contact.p}</p>
        <p className="mt-4">
          <a href="mailto:hi.hache.cervera@gmail.com">hi.hache.cervera@gmail.com</a>{' '}
          <a href="https://www.linkedin.com/in/hache-cervera">LinkedIn</a>
        </p>
      </Section>
    </main>
  );
}

export function render(lang = 'en') {
  return renderToStaticMarkup(<StaticHome t={translations[lang]} />);
}
