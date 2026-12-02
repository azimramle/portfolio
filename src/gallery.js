import { BASE } from './base.js';
// ==========================================================
// Photo slideshows (carousels) and a full-screen photo viewer.
//
// HOW TO ADD PHOTOS: put files in public/images named after the slideshow:
//   utem.jpg, utem-2.jpg, utem-3.jpg ...      (UTeM, Education)
//   kms.jpg, kms-2.jpg ...                     (Kolej Matrikulasi Selangor)
//   sms.jpg, sms-2.jpg ...                     (SMS Muzaffar Shah)
//   hackathon.jpeg, hackathon-2.jpg ...        (Hackathon, Achievements)
//   deans-list.jpg, se-club.jpg, school-leadership.jpg ... (Achievements story page)
//   cert-1.jpg, cert-2.jpg ...                 (Certificates, see certificates.js)
// Any of .png / .jpg / .jpeg / .webp works. Slides appear in number order.
// ==========================================================

// A fresh id per page load so swapped or removed photos always show their latest version
const LOAD_ID = Date.now().toString(36);
const EXT = ['jpg', 'jpeg', 'png', 'webp'];
const MAX_SLIDES = 12;

export function probe(base) {
  return new Promise(resolve => {
    let i = 0;
    const next = () => {
      if (i >= EXT.length) return resolve(null);
      const url = `${BASE}images/${base}.${EXT[i++]}?v=${LOAD_ID}`;
      const img = new Image();
      img.onload = () => resolve(url);
      img.onerror = next;
      img.src = url;
    };
    next();
  });
}

// Finds name, name-2, name-3 ... (also name-1) until one is missing.
export async function findImages(name) {
  const found = [];
  const first = (await probe(name)) || (await probe(`${name}-1`));
  if (!first) return found;
  found.push(first);
  for (let n = 2; n <= MAX_SLIDES; n++) {
    const url = await probe(`${name}-${n}`);
    if (!url) break;
    found.push(url);
  }
  return found;
}

export function carouselHTML(name, { alt = '', empty = 'Photos coming soon', fit = 'cover', ratio = '4/3' } = {}) {
  return `<div class="carousel fit-${fit}" data-gallery="${name}" data-alt="${alt}" style="--ratio:${ratio}" aria-roledescription="carousel" aria-label="${alt || name} photos">
    <div class="car-viewport"><div class="car-track"></div>
      <div class="car-empty"><span class="car-empty-icon" aria-hidden="true">▣</span><span>${empty}</span><small>Add <code>${name}.jpg</code>, <code>${name}-2.jpg</code> … to public/images</small></div>
    </div>
    <button class="car-btn prev" type="button" aria-label="Previous photo">←</button>
    <button class="car-btn next" type="button" aria-label="Next photo">→</button>
    <div class="car-foot"><div class="car-dots" role="tablist"></div><span class="car-count" aria-live="polite"></span></div>
    <p class="car-caption" aria-live="polite"></p>
  </div>`;
}

const AUTO_MS = 4000;      // time each photo stays before sliding on
const AUTO_PAUSE = 6000;   // wait this long after the visitor last used the carousel

export function initCarousels(root = document) {
  root.querySelectorAll('.carousel[data-gallery]').forEach(async car => {
    if (car.dataset.ready) return;
    car.dataset.ready = '1';
    const urls = await findImages(car.dataset.gallery);
    mountCarousel(car, urls);
  });
}

// Simple linear carousel: photos in a row that slide left and right
export function mountCarousel(car, urls, { captions = [] } = {}) {
  const dots = car.querySelector('.car-dots');
  const count = car.querySelector('.car-count');
  const caption = car.querySelector('.car-caption');
  const viewport = car.querySelector('.car-viewport');
  if (!urls.length) { car.classList.add('is-empty'); return; }
  car.classList.add('has-slides');
  const n = urls.length;
  if (n > 1) car.classList.add('multi');
  const alt = car.dataset.alt || '';
  const altFor = i => `${alt}${n > 1 ? ` (${i + 1} of ${n})` : ''}`;
  dots.innerHTML = n > 1 ? urls.map((_, i) => `<button type="button" role="tab" aria-label="Photo ${i + 1}"></button>`).join('') : '';
  viewport.innerHTML = `<div class="car-track">${urls.map((u, i) => `<figure class="car-slide"><button type="button" class="car-open" data-index="${i}" aria-label="View photo ${i + 1} larger"><img src="${u}" alt="${altFor(i)}" loading="lazy" draggable="false"></button></figure>`).join('')}</div>`;
  const track = viewport.querySelector('.car-track');

  let index = 0;
  let lastTouch = 0;   // when the visitor last used the carousel
  const go = i => {
    index = ((i % n) + n) % n;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.querySelectorAll('button').forEach((d, k) => d.setAttribute('aria-selected', String(k === index)));
    count.textContent = n > 1 ? `${index + 1} / ${n}` : '';
    if (caption) caption.textContent = captions[index] || '';
  };

  const touch = () => { lastTouch = Date.now(); };
  car.addEventListener('pointerdown', touch);
  car.addEventListener('keydown', touch);
  car.querySelector('.prev').addEventListener('click', () => go(index - 1));
  car.querySelector('.next').addEventListener('click', () => go(index + 1));
  dots.querySelectorAll('button').forEach((d, k) => d.addEventListener('click', () => go(k)));

  // Auto-advance: only while on screen, paused on hover/focus, for a while after the visitor uses it,
  // while a photo is open or the intro is playing, and never for people who turn off animations
  if (n > 1 && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    let visible = false;
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; }, { threshold: 0.35 }).observe(car);
    setInterval(() => {
      if (!visible || document.hidden || car.matches(':hover') || car.contains(document.activeElement)) return;
      if (Date.now() - lastTouch < AUTO_PAUSE || document.querySelector('dialog[open], .ib-layer')) return;
      go(index + 1);
    }, AUTO_MS);
  }
  car.tabIndex = 0;
  car.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
    if (e.key === 'Enter' && e.target === car) openViewer(urls, index, alt, captions);
  });

  // Swipe (touch) and drag (mouse)
  let startX = null, moved = false;
  viewport.addEventListener('pointerdown', e => { startX = e.clientX; moved = false; });
  viewport.addEventListener('pointerup', e => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 40 && n > 1) { moved = true; go(index + (dx < 0 ? 1 : -1)); }
  });
  track.addEventListener('click', e => {
    if (moved) { moved = false; return; }
    const b = e.target.closest('.car-open');
    if (b) openViewer(urls, Number(b.dataset.index), alt, captions);
  });
  go(0);
}

// Full-screen viewer, shared by carousels and certificates
let viewer;
export function openViewer(urls, start = 0, alt = '', captions = []) {
  if (!viewer) {
    viewer = document.createElement('dialog');
    viewer.className = 'viewer';
    viewer.innerHTML = `<button class="viewer-close" type="button" aria-label="Close">×</button>
      <button class="viewer-nav prev" type="button" aria-label="Previous">←</button>
      <figure><img alt=""><figcaption></figcaption></figure>
      <button class="viewer-nav next" type="button" aria-label="Next">→</button>`;
    document.body.appendChild(viewer);
    viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
  }
  let i = start;
  const img = viewer.querySelector('img');
  const cap = viewer.querySelector('figcaption');
  const show = () => {
    i = (i + urls.length) % urls.length;
    img.src = urls[i];
    img.alt = alt;
    cap.textContent = [captions[i], urls.length > 1 ? `${i + 1} / ${urls.length}` : ''].filter(Boolean).join(' · ');
  };
  viewer.querySelector('.prev').onclick = () => { i--; show(); };
  viewer.querySelector('.next').onclick = () => { i++; show(); };
  viewer.classList.toggle('single', urls.length < 2);
  viewer.onkeydown = e => {
    if (e.key === 'ArrowLeft') { i--; show(); }
    if (e.key === 'ArrowRight') { i++; show(); }
  };
  show();
  viewer.showModal();
}
