// Builds dist/: copies public/ and writes the home and /research/ in both languages,
// plus one noindex copy of the home per reference in alias-codes.json.
// No framework. three.js only draws the chip (src/chip.js). Content in src/content.mjs, drawings in src/pixels.mjs.
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { buildSync } from 'esbuild';
import { brands, copy, projects, studies } from '../src/content.mjs';
import { art, cat, field, up } from '../src/pixels.mjs';

const SITE = 'https://hache-cervera.github.io';
const hash = (f) => createHash('sha256').update(readFileSync(f)).digest('hex').slice(0, 8);
const css = `/site.css?v=${hash('public/site.css')}`;
const js = `/site.js?v=${hash('public/site.js')}`;
const fx = `/fx.js?v=${hash('public/fx.js')}`;

rmSync('dist', { recursive: true, force: true });
cpSync('public', 'dist', { recursive: true });
buildSync({ entryPoints: ['src/chip.js'], outfile: 'dist/chip.js', bundle: true, minify: true, format: 'esm', target: 'es2020', legalComments: 'none' });
const chip = `/chip.js?v=${hash('dist/chip.js')}`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const studyArt = {
  quantum: `<img src="/research/img/qs-card.webp" alt="" width="580" height="810" />`,
  passwords: art.locks,
  certificates: art.paper,
  catalogues: art.photo,
  councils: field(49, 42, 7),
  ibex: field(35, 0, 7),
};

// Drawing the chip shows when a study is hovered or focused.
const onChip = { quantum: 'fifteen', passwords: 'lock', certificates: 'paper', catalogues: 'photo', councils: 'hall', ibex: 'bot' };

const studyRow = (s, lang, h) => {
  const d = s[lang];
  return `<li><a class="study s-${s.id}" data-show="${onChip[s.id]}" href="${d.href}">
        <div class="art">${studyArt[s.id]}</div>
        <div><${h}>${esc(d.title)}</${h}><p class="note">${esc(d.note)}</p></div>
        <p class="stat">${s.stat[lang] ?? s.stat}</p>
      </a></li>`;
};

const projectItem = (p, lang) => {
  const d = p[lang], tag = d.href ? 'a' : 'div';
  return `<li><${tag} class="project p-${p.id}" data-show="${p.id}"${d.href ? ` href="${d.href}"` : ''}>
        <div class="art">${art[p.id]}</div>
        <h3>${p.name[lang] ?? p.name}</h3><p class="note">${esc(d.note)}</p>
      </${tag}></li>`;
};

function page({ lang, path, title, desc, main, jsonld, isHome, extraScript = '' }) {
  const t = copy[lang], other = copy[t.other];
  const key = isHome ? 'home' : 'research';
  const nav = (href, label, here) => `<a href="${href}"${here ? ' aria-current="page"' : ''}>${label}</a>`;
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}" />
  <link rel="canonical" href="${SITE}${path}" />
  <link rel="alternate" hreflang="en" href="${SITE}${copy.en[key]}" />
  <link rel="alternate" hreflang="es" href="${SITE}${copy.es[key]}" />
  <link rel="alternate" hreflang="x-default" href="${SITE}${copy.en[key]}" />
  <meta name="google-site-verification" content="R6qiue6FUEtHdczq_aSZvCTrqQ377vGusG9LYXNbzgs" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${SITE}${path}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:image" content="${SITE}/og-home.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="theme-color" content="#FAFAF8" />
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <link rel="manifest" href="/manifest.webmanifest" />
  <link rel="preload" href="/fonts/archivo-latin-var.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="${css}" />
  <script>try { document.documentElement.dataset.theme = localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'; if (document.documentElement.dataset.theme === 'dark') document.querySelector('[name=theme-color]').content = '#111112'; } catch (e) {}</script>
  <script src="${js}" defer></script>
  <script src="${fx}" defer></script>
  <script src="/stats.js" defer></script>
  <script type="module" src="${chip}"></script>${extraScript}
  <script type="application/ld+json">${JSON.stringify(jsonld)}</script>
</head>
<body>
  <canvas class="chip" aria-hidden="true"></canvas>
  <a class="skip" href="#main">${t.skip}</a>
  <header>
    <a class="logo" href="${t.home}">${cat()}<span>Hache Cervera</span></a>
    <nav aria-label="${t.menu}">
      ${nav(t.research, t.nav.research, !isHome)}
      ${nav(`${isHome ? '' : t.home}#projects`, t.nav.projects)}
      ${nav(`${isHome ? '' : t.home}#about`, t.nav.about)}
    </nav>
    <div class="tools">
      <a href="${other[key]}" hreflang="${t.other}" lang="${t.other}" data-lang="${t.other}">${t.other.toUpperCase()}</a>
      <button type="button" data-theme-toggle aria-label="${t.theme}"></button>
    </div>
  </header>
  <main id="main" tabindex="-1">
${main}
  </main>
  <footer data-chip="contact">
    <div class="slot"></div>
    <a class="mail" href="mailto:hi.hache.cervera@gmail.com">hi.hache.cervera<wbr />@gmail.com</a>
    <p>
      <a href="https://www.linkedin.com/in/hache-cervera">LinkedIn</a>
      <a href="https://github.com/hache-cervera">GitHub</a>
      <a href="https://www.npmjs.com/~hache-cervera">npm</a>${isHome ? '' : `
      <a href="#" data-cookies>Cookies</a>`}
      <span>© 2027 Ada (Hache) Cervera, Valencia</span>
      <a class="top" href="#" aria-label="${t.top}"><b>${t.top}</b>${up}</a>
    </p>
  </footer>
</body>
</html>
`;
}

const person = {
  '@context': 'https://schema.org', '@type': 'Person', name: 'Ada (Hache) Cervera', givenName: 'Ada', familyName: 'Cervera Noguerón',
  alternateName: ['Ada Cervera', 'Ada Cervera Noguerón', 'Hache Cervera'], url: `${SITE}/`, image: `${SITE}/og-home.jpg`,
  jobTitle: 'Web Platform, Infrastructure, Security and WordPress Specialist', email: 'mailto:hi.hache.cervera@gmail.com',
  address: { '@type': 'PostalAddress', addressLocality: 'Valencia', addressCountry: 'ES' }, knowsLanguage: ['es', 'ca', 'en'],
  sameAs: ['https://www.linkedin.com/in/hache-cervera', 'https://github.com/hache-cervera', 'https://www.npmjs.com/~hache-cervera'],
};

const home = (lang) => {
  const t = copy[lang];
  return page({
    lang, path: t.home, title: t.title, desc: t.desc, jsonld: person, isHome: true,
    main: `    <section class="hero" data-chip="hero">
      <h1>${t.h1.map((l) => `<span>${l}</span>`).join(' ')}</h1>
      <p>${t.field}</p>
      <div class="slot"></div>
    </section>
    <section id="research" class="beside" data-chip="research">
      <div class="head"><h2>${t.nav.research}</h2><a href="${t.research}">${t.all}</a></div>
      <ul>
      ${studies.filter((s) => s.home).slice(0, 3).map((s) => studyRow(s, lang, 'h3')).join('\n      ')}
      </ul>
    </section>
    <section id="projects" class="beside" data-chip="projects">
      <div class="head"><h2>${t.nav.projects}</h2></div>
      <div class="deck"><div class="slot"></div>
      <ul class="grid">
      ${projects.map((p) => projectItem(p, lang)).join('\n      ')}
      <li><a class="project client" data-show="windows" href="${t.work}"><div class="art">${art.windows}</div><h3>${t.client}</h3><p class="note">${t.clientNote}</p></a></li>
      </ul>
      <p class="dots" aria-hidden="true">${'<i></i>'.repeat(projects.length + 1)}</p></div>
    </section>
    <section class="brands beside" data-chip="brands">
      <h2>${t.brands}</h2>
      <ul>${brands.map(([name, file]) => `<li><img src="/logos/${file}.webp" alt="${name}" width="500" height="200" loading="lazy" /></li>`).join('')}</ul>
    </section>
    <section id="about" class="beside" data-chip="about">
      <div class="head"><h2>${t.nav.about}</h2></div>
      <dl>${t.facts.map(([k, v]) => `<div><dt>${k}</dt>${v.map((x) => `<dd>${x}</dd>`).join('')}</div>`).join('')}<div class="learning"><dt>${t.learning[0]}</dt><dd>${t.learning[1]}<i class="blink" aria-hidden="true"></i></dd></div></dl>
    </section>`,
  });
};

const research = (lang) => {
  const t = copy[lang];
  return page({
    lang, path: t.research, title: `${t.nav.research} | Hache Cervera`, desc: t.researchDesc, isHome: false,
    extraScript: '\n  <script src="/consent.js" defer></script>',
    jsonld: {
      '@context': 'https://schema.org', '@type': 'CollectionPage', name: t.nav.research, description: t.researchDesc, inLanguage: lang, url: SITE + t.research,
      hasPart: studies.map((s) => ({ '@type': 'Article', headline: s[lang].title, url: SITE + s[lang].href, datePublished: s.date })),
    },
    main: `    <section class="index beside" data-chip="research">
      <div class="head"><h1>${t.nav.research}</h1><p>${t.researchNote}</p></div>
      <ul>
      ${studies.map((s) => studyRow(s, lang, 'h2')).join('\n      ')}
      </ul>
    </section>`,
  });
};

const write = (path, html) => {
  mkdirSync(`dist${path}`, { recursive: true });
  writeFileSync(`dist${path}index.html`, html);
};

const refs = JSON.parse(readFileSync('scripts/alias-codes.json', 'utf8'));
for (const lang of ['en', 'es']) {
  const html = home(lang);
  write(copy[lang].home, html);
  write(copy[lang].research, research(lang));
  // Links sent in application emails: same page, counted under their own path, not indexed.
  const ref = html
    .replace(`<html lang="${lang}">`, `<html lang="${lang}" data-ref>`)
    .replace('<link rel="canonical"', '<meta name="robots" content="noindex" />\n  <link rel="canonical"');
  for (const r of refs) write(`${copy[lang].home}${r}/`, ref);
}

// Content-Security-Policy for every page. GitHub Pages cannot send headers, so it goes in a <meta>.
// Inline scripts are allowed by hash; Google Analytics only on pages with the cookie banner, YouTube only on /work/.
const GA = 'https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com';
function policy(html) {
  const ga = html.includes('/consent.js') ? ` ${GA}` : '';
  const hashes = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => ` 'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`).join('');
  return [
    "default-src 'none'",
    `script-src 'self'${hashes}${ga ? ' https://www.googletagmanager.com' : ''}`,
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self'", "media-src 'self'", "manifest-src 'self'",
    `img-src 'self' data: https://hache.goatcounter.com${ga}`,
    `connect-src 'self' https://hache.goatcounter.com${ga}`,
    ...(html.includes('youtube-nocookie.com') ? ['frame-src https://www.youtube-nocookie.com'] : []),
    "base-uri 'none'", "form-action 'none'",
  ].join('; ');
}
for (const f of readdirSync('dist', { recursive: true })) {
  if (!f.endsWith('.html')) continue;
  const html = readFileSync(`dist/${f}`, 'utf8');
  const charset = /<meta charset="[^"]*" ?\/?>/i;
  if (!charset.test(html)) continue; // Google's verification file
  writeFileSync(`dist/${f}`, html.replace(charset, (m) => `${m}\n  <meta http-equiv="Content-Security-Policy" content="${policy(html)}" />`));
}
console.log(`built dist/ with the home, /research/ and ${refs.length} reference pages per language`);
