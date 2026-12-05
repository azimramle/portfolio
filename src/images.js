// ==========================================================
// Photos in public/images. The list is made by vite.config.js, so the site knows
// which photos exist without trying every file name, and each address carries a
// fingerprint (?v=...) so browsers can keep photos cached until they change.
//
// Each photo has a large copy (public/images/name.webp, up to 1400px) and a
// small copy (public/images/sm/name.webp, up to 800px) for slideshows and cards.
// Run `npm run photos` after adding .jpg/.png photos to make these copies.
// ==========================================================
import list from 'virtual:image-list';
import { BASE } from './base.js';

export const hasImage = name => !!list[name];

// Address of a photo: size 'sm' (small copy, if there is one) or 'lg' (large)
export function imageUrl(name, size = 'lg') {
  const f = list[name];
  if (!f) return null;
  const small = size === 'sm' && f.s;
  return `${BASE}images/${small ? 'sm/' : ''}${name}.${small ? 'webp' : f.e}?v=${f.v}`;
}

// src + srcset + sizes for an <img>, so phones and laptops each download a suitable size
export function imgAttrs(name, sizes = '100vw') {
  const f = list[name];
  if (!f) return '';
  if (!f.s) return `src="${imageUrl(name)}"`;
  return `src="${imageUrl(name, 'sm')}" srcset="${imageUrl(name, 'sm')} 800w, ${imageUrl(name)} 1400w" sizes="${sizes}"`;
}

// name, name-2, name-3 ... (also accepts name-1 as the first) in number order
export function seriesNames(name, max = 40) {
  const names = [];
  const first = list[name] ? name : list[`${name}-1`] ? `${name}-1` : null;
  if (!first) return names;
  names.push(first);
  for (let n = 2; n <= max && list[`${name}-${n}`]; n++) names.push(`${name}-${n}`);
  return names;
}

// Turns "/images/masakgram.jpg" (as written in projects.js) into the photo's name, if it's one of ours
export const nameFromPath = path => {
  const m = /^\/images\/([^/]+)\.(webp|jpe?g|png)$/i.exec(path || '');
  return m && list[m[1]] ? m[1] : null;
};
