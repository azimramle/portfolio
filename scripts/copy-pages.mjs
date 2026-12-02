// After `vite build`: give every page its own copy of index.html (dist/about/index.html ...)
// so GitHub Pages serves each address directly, and 404.html for anything else.
import { copyFileSync, mkdirSync } from 'node:fs';
import { projectData } from '../src/projects.js';

const pages = ['about', 'education', 'achievements', 'skills', 'projects', 'qualities', 'contact',
  ...projectData.map(p => `projects/${p.slug}`)];
for (const page of pages) {
  mkdirSync(`dist/${page}`, { recursive: true });
  copyFileSync('dist/index.html', `dist/${page}/index.html`);
}
copyFileSync('dist/index.html', 'dist/404.html');
console.log(`Copied index.html for ${pages.length} pages + 404.html`);
