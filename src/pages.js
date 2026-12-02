import { pagerHTML } from './sections.js';
// Extra page: /achievements (story page)
import { achievements } from './achievements.js';
import { carouselHTML, initCarousels } from './gallery.js';
import { scrollToHash, popIn } from './interactions.js';

const arrow = (c = '↗') => `<span class="arrow" aria-hidden="true">${c}</span>`;

export function pageChrome({ crumbs = [] }, body) {
  return `
  <main class="project-page" id="top">
    ${crumbs.length ? `<nav class="wrap breadcrumb" aria-label="Breadcrumb">
      <ol>${crumbs.map((c, i) => i < crumbs.length - 1
        ? `<li><a href="${c[1]}">${c[0]}</a></li>`
        : `<li><span aria-current="page">${c[0]}</span></li>`).join('')}</ol>
    </nav>` : ''}
    ${body}
  </main>
  <footer class="footer">
    <div class="wrap footer-inner">
      <span>AZIM BIN RAMLE · PERSONAL PORTFOLIO</span>
      <span>UTeM · MELAKA, MALAYSIA</span>
      <a href="#top">Back to top ${arrow('↑')}</a>
    </div>
  </footer>`;
}

const fill = t => t.replace(/\[([^\]]+)\]/g, '<span class="fill-in">[$1]</span>');

/* ---------------- Achievements story page ---------------- */
export function renderAchievementsPage() {
  const stories = achievements.map((a, n) => `
    <section class="p-section story" id="${a.id}">
      <div class="wrap story-grid${n % 2 ? ' flip' : ''}">
        <div class="story-media">
          ${a.badge ? `<span class="badge">${a.badge}</span>` : ''}
          ${carouselHTML(a.gallery, { alt: a.title.join(' '), fit: a.fit || 'cover', empty: 'Photos coming soon' })}
        </div>
        <div class="story-body">
          <span class="label">${a.label}</span>
          <h2 class="story-title"><span>${a.title[0]}</span><span class="accent">${a.title[1]}</span></h2>
          ${a.story.map(t => `<p>${fill(t)}</p>`).join('')}
          <dl class="p-facts story-facts">${a.details.map(([k, v]) => `<div><dt>${k}</dt><dd>${fill(v)}</dd></div>`).join('')}</dl>
          <div class="chips">${a.tags.map(t => `<span class="chip">${t}</span>`).join('')}</div>
        </div>
      </div>
    </section>`).join('');

  return pageChrome({}, `
    <section class="section story-hero is-visible">
      <div class="wrap">
        <nav class="breadcrumb section-crumb" aria-label="Breadcrumb">
          <ol><li><a href="/">Home</a></li><li><span aria-current="page">Achievements</span></li></ol>
        </nav>
        <header class="sec-head"><h1 class="sec-title">ACHIEVEMENTS</h1></header>
      </div>
    </section>
    ${stories}
    <section class="p-section p-more">
      <div class="wrap">
        ${pagerHTML('achievements')}
      </div>
    </section>`);
}

export function initAchievementsPage() {
  document.title = 'Achievements | Azim Ramle';
  initCarousels();
  popIn();
  scrollToHash();
}
