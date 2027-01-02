import { useLang } from '../i18n';
import Words from './Words';

/* The latest study gets the picture; the rest are a list you can scan by
   question and by result. Every one has its own static page under /research.
   Rows carry bg-page because the chip would render through the text. */
export default function Research() {
  const { t } = useLang();
  const r = t.research;

  return (
    <section id="research" className="relative px-6 py-28 md:px-12 md:py-40">
      <div className="relative z-20 mx-auto w-full max-w-6xl">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.08em] text-accent-ink">{r.label}</p>
        <h2 className="mt-6 max-w-2xl font-display text-[clamp(1.9rem,3.5vw,2.8rem)] font-bold leading-[1.12] tracking-tightest">
          <Words>{r.h2}</Words>
        </h2>
        <p className="mt-4 max-w-xl text-muted-strong">{r.intro}</p>

        <a href={r.featured.href} className="group mt-14 grid border border-line bg-page transition-colors duration-300 hover:border-ink lg:grid-cols-[1.25fr_1fr]">
          <img
            src="research/img/qs-portada.webp"
            alt={r.featured.alt}
            width="1600"
            height="834"
            loading="lazy"
            className="h-full w-full object-cover object-right"
          />
          <div className="flex flex-col justify-center p-6 md:p-10">
            <p className="font-display text-xs font-semibold text-muted-strong">{r.featured.kicker}</p>
            <h3 className="mt-3 font-display text-2xl font-bold leading-tight tracking-tightest md:text-3xl">{r.featured.title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-strong">{r.featured.text}</p>
            <span className="mt-6 font-display text-sm font-semibold underline decoration-accent decoration-2 underline-offset-4 group-hover:text-accent-ink">
              {r.cta}
            </span>
          </div>
        </a>

        <ul className="mt-10 border-t border-line bg-page">
          {r.items.map((it) => (
            <li key={it.href} className="border-b border-line">
              <a
                href={it.href}
                className="group grid gap-x-8 gap-y-3 py-6 md:grid-cols-[130px_1fr_230px] md:items-baseline"
              >
                <p className="text-sm text-muted-strong">
                  {it.date}
                  <span className="ml-3 md:ml-0 md:block">{it.topic}</span>
                </p>
                <h3 className="font-display text-xl font-bold leading-snug tracking-tightest transition-colors duration-200 group-hover:text-accent-ink">
                  {it.title}
                </h3>
                <p className="flex items-baseline gap-3 md:block">
                  <span className="font-display text-2xl font-extrabold leading-none text-accent-ink">{it.stat}</span>
                  <span className="text-sm leading-snug text-muted-strong md:mt-1.5 md:block">{it.statLabel}</span>
                </p>
              </a>
            </li>
          ))}
        </ul>
        <a href={r.allHref} className="mt-8 inline-flex bg-page py-2 font-display text-sm font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-ink">
          {r.all}
        </a>
      </div>
    </section>
  );
}
