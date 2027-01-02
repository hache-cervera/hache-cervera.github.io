# Working notes for Claude

Companion to `README.md`, which covers the stack and the layout. This file covers
how to work in the repo without breaking things that have been broken before.

## Build and deploy

```bash
npm install
npm run build    # node scripts/build.mjs: copies public/ and writes the home and /research/
npm run preview  # serve dist/ on :4173
```

Pushing `main` deploys to GitHub Pages in about a minute and a half.

## What the site is

A personal site, not a CV: research, projects, a few facts, an email. The CV version (React and
the WebGL chip) is in the `version-cv` branch. The CV PDFs stay in `public/cv/` because emails
already sent link to them, but no page does.

- **Few words, more picture.** A name, a figure, a short note. No storytelling, no section intros.
  If a block needs a paragraph, it belongs in a study or a case page.
- **Look**: white space, thin lines, Archivo at moderate sizes, small pixel drawings, one red
  (`#EC4128`). Pink only for yogurTLS. No cards, shadows, gradients or rounded corners. Hache found
  full poster-style colour blocks too much for the site; those stay on LinkedIn.
- **The chip** (`src/chip.js`, bundled with esbuild into `dist/chip.js`) is the one moving object.
  `data-chip` on a section names its resting pose. Text goes on the left and leaves it room; check that
  it does not cover copy at 900, 1100 and 1440 wide. It is also a screen: `data-show` on a link names the drawing of `shapes` its cubes form on hover or focus.
  A tap throws the cubes up, a mouse drag spins it.
  Under 900 px it does not travel: the canvas sits in a `.slot` (hero, projects, footer) and scrolls with the page.
  Hero and footer always show the cat; the projects are a swipe carousel and the chip draws the one in the middle.
  A drawing must never change without the reader seeing why.
- **The rest of the motion** (`public/fx.js`): hero letters, titles that widen, drawings that assemble, pixels under
  the cursor, the page dissolving into the footer, the theme switch. All decoration: off with reduced motion, and the
  page must read the same without it. Hache wants it beautiful rather than useful.
- **Add a study**: first in `studies` in `src/content.mjs`, with its drawing in `studyArt`
  (`scripts/build.mjs`). `home: true` shows it on the home (three at most). Then `sitemap.xml`.
- **Add a project**: `projects` in `src/content.mjs`, drawing in `shapes` (`src/pixels.mjs`), used both by the
  page and by the chip.

## Everything ships twice

Home and `/research/` come from `src/content.mjs`, one object per language. The studies and the case
pages are hand-written static HTML under `public/`, English and Spanish apart, each with its own inline
`<style>` plus the shared `public/inner.css`. Relative paths differ by depth.

## Case pages

New case pages are built by copying an existing one (`devilfruittcg`, `decopam`,
`homelab`, `parts-catalogue`) and replacing the body. That keeps the inline CSS,
the theme toggle, the language switch, the lightbox and the analytics identical
across pages. Remember to change the `track()` page label, which is easy to
leave pointing at the page you copied.

**The gallery gotcha.** The template styles images as `.card figure img`. A bare
`<figure>` gets no sizing rules at all, so images render at natural width and the
grid resolves to pixel columns far wider than the container. Sections carry
`overflow: hidden`, so `document.scrollWidth` still matches the viewport while
the content is quietly clipped. Always use the full pattern:

```html
<div class="card">
  <figure><img src="…" width="…" height="…" loading="lazy" data-zoom /></figure>
  <div class="body"><h3>…</h3><p>…</p></div>
</div>
```

Add `class="card wide"` for a shot that should span the grid. `data-zoom` is
what wires an image into the lightbox.

Every image needs explicit `width` and `height`. Lazy loading without intrinsic
dimensions reserves no space and causes layout shift.

## Writing

- No em-dashes. No emojis in the interface; inline stroke SVG icons instead.
- Say what something is, not what it is like. No agency-brochure register.
- No "X, not Y" contrasts, no closing morals, no middle dots, arrows or curly quotes in the copy. Code comments
  follow the same rule: what it does, or why, in one line.
- Numbers beat adjectives. If a figure exists in the source material, use it.
- Claims stay checkable. When something has not been measured yet, say so on the
  page rather than implying a result.
- Spanish and English are both written, not translated word for word.

## What does not get published

- **Client work**: a note above the `/work` filters explains that NDAs, client
  intranets and staging keep part of it off the page. Do not name themes,
  plugins or tooling for client sites unless Hache says to.
- **The homelab**: the case page describes the architecture and the incidents,
  never the coordinates. LAN and Tailscale addresses, tunnel and disk
  identifiers, OAuth client ids, private subdomains and phone numbers all stay
  out. Scan any new vault material before using it.

## Checking the work

Chromium is at `/opt/pw-browsers/chromium-1194/chrome-linux/chrome` with
`playwright-core`. Check at 1440 and 390 wide, in both themes.

`document.scrollWidth === innerWidth` is not an overflow test here, because
sections clip. Walk the DOM and compare each element against its parent instead.
Nothing should overflow. WebGL in headless Chrome needs `--use-gl=swiftshader --enable-unsafe-swiftshader`.

## Security

- The build writes a Content-Security-Policy `<meta>` in every page (`policy()` in `scripts/build.mjs`). Inline scripts
  go in by hash, so edit them freely, but inline handlers (`onclick="…"`) and new external hosts are blocked until added there.
- `public/count.js` is our copy of GoatCounter's script. Update it by hand from `arp242/goatcounter`.
- Actions are pinned to a commit. `public/.well-known/security.txt` expires on 31 December 2027.
- The repo is public, history and branches included: only site files go in.

## Visit counts and email references

`public/stats.js` loads GoatCounter (`hache.goatcounter.com`, no cookies) on every
page: the home and `/research/` via the build, each static page next to `consent.js`, and
`404.html`. New static pages need the same `<script src="/stats.js" defer>` line.

Application emails link to `/ref-NNNN/` or `/es/ref-NNNN/`. The build
(`scripts/build.mjs`) writes a noindex copy of the home for every reference in
`scripts/alias-codes.json`; canonical stays on the home. Numbers are random on
purpose, so a recipient cannot infer how many applications went out. Which company
got which reference is kept outside the repo. On these pages `stats.js` also sends
events, all of them only after a real (trusted) mouse, touch, wheel or key input and
never when `navigator.webdriver` is set: `leido` (10 visible seconds or a scroll),
`1-minuto`, `scroll-50`, `scroll-100` and `clic-<cv|linkedin|email|investigacion|proyectos>`,
each sent as `<name> <path>`. The tracking sheet reads the word before the space.
Google's link previews (Sheets, Gmail) open these pages from US data centres with Chrome
on Windows and used to fire `leido` by scrolling; that is why the input is required.
Adding references: append to the JSON, never renumber.

`count.js` takes the path from `<link rel="canonical">` when it is on the same host,
and reference pages point their canonical at the home, so `stats.js` overrides the
path on them. Without it every reference visit counts as `/` (this shipped once,
in October 2026). Localhost cannot show the bug, because the canonical host differs.
`npm run check:stats` loads every page of `dist/` under the real origin, with the
GoatCounter endpoint blocked, and fails if a reference page would count under any
other path. The deploy workflow runs it after the build.
