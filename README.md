# Azim Ramle · Personal Portfolio

A Vite website (plain JavaScript, no framework) for my HCI personal digital portfolio.

## Run it on your computer

Double-click `Start-Portfolio.cmd`, or open this folder in a terminal and run `npm run dev`, then open the address it prints (usually http://localhost:5173). The first run installs the packages.

## Pages

| Address | Page |
| --- | --- |
| `/` | Home (hero) |
| `/about`, `/education`, `/skills`, `/projects`, `/qualities`, `/contact` | One section each, with breadcrumb and previous / next links |
| `/achievements` | Achievement stories with photo slideshows |
| `/projects/<slug>` | One page per project |

## Where things live

- `src/portfolio-content.html`: nav bar, hero and the text of each section page
- `src/projects.js`: the projects (each one gets its own page)
- `src/achievements.js`: the achievement stories
- `src/certificates.js`: certificate titles
- `src/contact-config.js`: contact form key (Web3Forms) and email
- `src/styles.css`: all styling
- `src/main.js`: page routing; `src/sections.js`: section pages and the nav bar
- `src/interactions.js`, `src/gallery.js`, `src/effects.js`, `src/intro.js`: photos, slideshows, background, intro animation
- `public/images`: website photos as .webp (large copies, plus small copies in `public/images/sm`). To add photos, drop .jpg/.png files in `public/images` and run `npm run photos` (needs ffmpeg). Your full-size originals stay in `images/` (not part of the website).

## Build for publishing

`npm run build` creates the `dist` folder (with a copy of the page for every address, plus 404.html).

## Publishing on GitHub Pages

The repository is `azimramle/portfolio`, so the site lives at https://azimramle.github.io/portfolio/ (set in `vite.config.js`; `src/base.js` adds `/portfolio/` to every link). Every push to `main` rebuilds and publishes it automatically (`.github/workflows/deploy.yml`). `scripts/copy-pages.mjs` gives every page its own `index.html` so addresses like `/about` work directly.
