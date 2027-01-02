import { useEffect, useState } from 'react';
import { useLang } from '../i18n';

/* Top right: the three sections, a plain EN/ES switch and the eclipse theme
   button (an orange sun that slides into a crescent moon). The theme choice
   shares its localStorage key with /work so both pages stay in sync. */
export default function TopControls() {
  const { lang, setLang, t } = useLang();
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* private mode */
    }
    window.dispatchEvent(new CustomEvent('themechange', { detail: theme }));
  }, [theme]);

  // Each language has its own URL, so switching navigates to it.
  const choose = (code) => {
    try {
      localStorage.setItem('lang', code);
    } catch {
      /* private mode */
    }
    const onEs = window.location.pathname.startsWith('/es');
    if (code === 'es' && !onEs) window.location.assign('/es/');
    else if (code === 'en' && onEs) window.location.assign('/');
    else setLang(code);
  };

  const langChip = (code) =>
    `flex h-10 w-10 items-center justify-center border border-line ctl-surface font-display text-xs font-semibold uppercase tracking-[0.04em] backdrop-blur-sm transition-colors duration-200 ${
      lang === code ? 'text-ink border-b-2 border-b-accent!' : 'text-muted hover:text-ink hover:border-ink'
    }`;

  return (
    <div className="absolute inset-x-4 top-4 z-40 flex flex-wrap justify-end gap-2 md:fixed md:left-auto md:right-6 md:top-6">
      <nav aria-label={t.nav.label} className="order-last flex w-full border border-line ctl-surface backdrop-blur-sm md:order-none md:w-auto">
        {['research', 'projects', 'about'].map((id) => (
          <a
            key={id}
            href={`#${id}`}
            className="flex h-11 flex-1 items-center justify-center px-3 font-display text-xs font-semibold text-ink transition-colors duration-200 hover:text-accent-ink md:h-[38px] md:px-4"
          >
            {t.nav[id]}
          </a>
        ))}
      </nav>
      <div className="flex">
        <button type="button" onClick={() => choose('en')} aria-pressed={lang === 'en'} className={langChip('en')}>
          EN
        </button>
        <button type="button" onClick={() => choose('es')} aria-pressed={lang === 'es'} className={`-ml-px ${langChip('es')}`}>
          ES
        </button>
      </div>

      <button
        type="button"
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        aria-label={theme === 'dark' ? t.toLight : t.toDark}
        className="tbtn ctl-surface backdrop-blur-sm"
      >
        <span className="sky" aria-hidden="true">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => (
            <span key={r} className="ray" style={{ '--r': `${r}deg` }} />
          ))}
          <span className="core" />
          <span className="veil" />
        </span>
      </button>
    </div>
  );
}
