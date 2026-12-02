import { pageUrl, withBase } from './base.js';
// ==========================================================
// Separate pages for each part of the portfolio.
// /about, /education, /skills, /projects, /qualities and /contact reuse the
// home page content but keep only their own section, with a breadcrumb at the
// top and previous / next links at the bottom. Achievements has its own story page.
// ==========================================================

// Page order, used for the previous / next links
export const pageOrder = [
  { id: 'about', title: 'About', href: '/about' },
  { id: 'education', title: 'Education', href: '/education' },
  { id: 'achievements', title: 'Achievements', href: '/achievements' },
  { id: 'skills', title: 'Skills', href: '/skills' },
  { id: 'projects', title: 'Projects', href: '/projects' },
  { id: 'qualities', title: 'Personal qualities', href: '/qualities' },
  { id: 'contact', title: 'Contact', href: '/contact' }
];

export const sectionPages = ['about', 'education', 'skills', 'projects', 'qualities', 'contact'];

// Old links like /#projects now go to /projects
export function redirectOldHash(path) {
  const id = location.hash.slice(1);
  if (path === '/' && id === 'achievements') { location.replace(pageUrl('achievements')); return null; }
  if (path === '/' && sectionPages.includes(id)) {
    history.replaceState(null, '', pageUrl(id));
    return id;
  }
  return null;
}

// Prev / next links for any page in the order (also used on the achievements page)
export function pagerHTML(id) {
  const i = pageOrder.findIndex(p => p.id === id);
  const prev = i > 0 ? pageOrder[i - 1] : { title: 'Home', href: '/' };
  const next = i < pageOrder.length - 1 ? pageOrder[i + 1] : { title: 'Home', href: '/' };
  return `
    <nav class="page-pager" aria-label="More pages">
      <a class="pager-link prev" href="${prev.href}"><small>← Previous</small><span>${prev.title}</span></a>
      <a class="pager-link next" href="${next.href}"><small>Next →</small><span>${next.title}</span></a>
    </nav>`;
}

export function setupSectionPage(id) {
  const info = pageOrder.find(p => p.id === id);
  document.body.dataset.page = id;
  document.title = `${info.title} | Azim Ramle`;

  // Keep only this section (removing the rest also stops their photos from downloading)
  document.querySelectorAll('main > section').forEach(s => { if (s.id !== id) s.remove(); });
  const section = document.getElementById(id);
  const wrap = section.querySelector('.wrap');

  // The section title is this page's main heading
  const h2 = section.querySelector('.sec-title');
  if (h2) { const h1 = document.createElement('h1'); h1.className = h2.className; h1.innerHTML = h2.innerHTML; h2.replaceWith(h1); }

  // Breadcrumb: Home / This page
  wrap.insertAdjacentHTML('afterbegin', withBase(`
    <nav class="breadcrumb section-crumb" aria-label="Breadcrumb">
      <ol><li><a href="/">Home</a></li><li><span aria-current="page">${info.title}</span></li></ol>
    </nav>`));
  wrap.insertAdjacentHTML('beforeend', withBase(pagerHTML(id)));

  section.classList.add('is-visible');
}

// Home page: just the hero. Every other section lives on its own page.
export function setupHome() {
  document.querySelectorAll("main > section").forEach(s => { if (!s.classList.contains("hero")) s.remove(); });
  // An old #section link clicked while already on home: open that page instead
  window.addEventListener("hashchange", () => {
    const id = location.hash.slice(1);
    if (id === "achievements") location.replace(pageUrl("achievements"));
    else if (sectionPages.includes(id)) location.replace(pageUrl(id));
  });
}

// The floating nav bar on every page: menu button, scroll shadow, current page
export function setupSharedNav(path) {
  const menu = document.querySelector('#menu');
  const mb = document.querySelector('#menu-btn');
  if (menu && mb) {
    const setMenu = open => {
      menu.classList.toggle('open', open);
      mb.setAttribute('aria-expanded', String(open));
      mb.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      mb.textContent = open ? '×' : '☰';
    };
    mb.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('click', e => { if (!menu.contains(e.target) && !mb.contains(e.target)) setMenu(false); });
  }
  const bar = document.querySelector('.floatbar');
  const onScroll = () => bar.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Project pages count as "Projects"
  const current = pageUrl(path.startsWith('/projects') ? '/projects' : path);
  document.querySelectorAll('.nav a, .menu-panel a, .floatbar .pill-btn').forEach(a => {
    if (a.getAttribute('href') === current) { a.classList.add('active'); a.setAttribute('aria-current', 'page'); }
  });
}
