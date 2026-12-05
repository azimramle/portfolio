// After `vite build`: give every page its own copy of index.html (dist/about/index.html ...)
// so GitHub Pages serves each address directly, and 404.html for anything else.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';

// project slugs, read straight from src/projects.js (skipping any marked hidden: true)
const src = readFileSync('src/projects.js', 'utf8');
const slugs = src.split(/\n  \{/).slice(1)
  .filter(block => !/hidden: true/.test(block))
  .map(block => /slug: '([^']+)'/.exec(block)?.[1])
  .filter(Boolean);

const pages = ['about', 'education', 'achievements', 'skills', 'projects', 'qualities', 'contact',
  ...slugs.map(s => `projects/${s}`)];
for (const page of pages) {
  mkdirSync(`dist/${page}`, { recursive: true });
  copyFileSync('dist/index.html', `dist/${page}/index.html`);
}
copyFileSync('dist/index.html', 'dist/404.html');
console.log(`Copied index.html for ${pages.length} pages + 404.html`);
