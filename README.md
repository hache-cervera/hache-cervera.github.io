# Hache Cervera: research and projects

My personal site: the studies I publish under `/research/`, the projects I build at home and a little about me. Each study comes with its method and data so anyone can repeat it.

## Stack

Plain HTML and CSS, no framework. The microchip with the cat is drawn live with [three.js](https://threejs.org) and moves with the scroll. The small drawings are pixels written as rectangles and turned into SVG at build time.

## Run it

```bash
npm install
npm run build    # writes dist/
npm run preview  # http://localhost:4173
```

## Where things live

```
src/content.mjs      # copy, studies and projects, in English and Spanish
src/pixels.mjs       # the pixel drawings
public/fx.js         # the other motion: letters, titles, pixels
src/chip.js          # the 3D chip and where it rests in each section
scripts/build.mjs    # writes the home and /research/ into dist/
public/site.css      # styles of the home and /research/
public/inner.css     # shared look of the studies and the case pages
public/research/     # studies with method and downloadable data
public/work/         # case studies
public/stats.js      # visit counts with GoatCounter, no cookies
```

Every push to `main` builds the site and deploys it to GitHub Pages.

Until January 2027 the home was a CV. That version is kept in the `version-cv` branch.

## How it's made

I designed and built it pair-programming with Claude. I decide what gets built, question what the tool suggests and read every line that ships. The research scripts are made the same way; choosing what to measure and checking the odd cases by hand stays with me.
