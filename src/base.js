// The site can live in a sub-folder (on GitHub Pages it is /portfolio/).
// BASE is "/" while developing and "/portfolio/" in the published build (see vite.config.js).
export const BASE = import.meta.env.BASE_URL;

// Links and images in the page HTML are written as "/about", "/images/x.jpg" ...
// This adds the sub-folder in front of them.
export const withBase = html => BASE === '/' ? html : html.replace(/(href|src)="\/(?!\/)/g, `$1="${BASE}`);

// The current page address without the sub-folder, e.g. "/about" (no trailing slash)
export function routePath() {
  let p = location.pathname;
  if (p.startsWith(BASE)) p = '/' + p.slice(BASE.length);
  return p.replace(/\/+$/, '') || '/';
}

// "/about" -> "/portfolio/about"
export const pageUrl = p => BASE + p.replace(/^\//, '');
