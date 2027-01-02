import { useLang } from '../i18n';
import Words from './Words';

/* Who is behind the site. The career fits in three lines on purpose:
   the full CV version of the home lives in the `version-cv` branch. */
export default function About() {
  const { t } = useLang();
  const a = t.about;

  return (
    <section id="about" className="relative px-6 py-28 md:px-12 md:py-40">
      <div className="relative z-20 mx-auto grid w-full max-w-6xl gap-14 md:grid-cols-[1.1fr_1fr] md:gap-20">
        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-[0.08em] text-accent-ink">{a.label}</p>
          <h2 className="mt-6 font-display text-[clamp(1.9rem,3.5vw,2.8rem)] font-bold leading-[1.12] tracking-tightest">
            <span className="block"><Words>{a.h2a}</Words></span>
            <span className="block"><Words>{a.h2b}</Words></span>
            <span className="block"><Words>{a.h2c}</Words></span>
          </h2>
          <p className="mt-8 max-w-lg text-lg leading-relaxed">{a.p1}</p>
          <p className="mt-5 max-w-lg text-lg leading-relaxed">{a.p2}</p>
        </div>

        <div className="md:pt-44">
          <h3 className="bg-page font-display text-sm font-semibold">{a.pathLabel}</h3>
          <ol className="mt-4 border-t border-line bg-page">
            {a.path.map((s) => (
              <li key={s.what} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[110px_1fr] sm:gap-4">
                <p className="text-sm text-muted-strong">{s.when}</p>
                <div>
                  <p className="font-display text-base font-semibold leading-snug">{s.what}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-strong">{s.detail}</p>
                </div>
              </li>
            ))}
          </ol>
          <dl className="bg-page">
            {a.facts.map((f) => (
              <div key={f.k} className="grid gap-1 border-b border-line py-4 text-sm sm:grid-cols-[110px_1fr] sm:gap-4">
                <dt className="text-muted-strong">{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
