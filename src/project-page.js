// Renders the page for one project: /projects/<slug>
import { projectData, projectUrl, coverFrame, projectsUsing } from './projects.js';
import { scrollToHash, loadPhotos, popIn } from './interactions.js';

const ICONS = {
  gamepad: '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="16" cy="11.5" r="1"/><circle cx="18" cy="13.5" r="1"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  layers: '<rect x="4" y="8" width="12" height="12" rx="1"/><path d="M8 8V4h12v12h-4"/>',
  gauge: '<path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l4-5"/><circle cx="12" cy="17" r="1.3"/>',
  keyboard: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
  save: '<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7V3M8 21v-7h8v7"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/><path d="M7 7.5h.01M7 16.5h.01"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  text: '<path d="M4 6h16M4 10h16M4 14h10M4 18h7"/>',
  film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2c3 .2 5.5 2.2 5.5 5.8"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
  brush: '<path d="M14 4l6 6-8.5 8.5-6-6z"/><path d="M5.5 12.5C3 13 3 16 2 20c4-1 7-1 7.5-3.5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'
};
const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.layers}</svg>`;
// A tool used in other projects too links to all of them
function toolChip(t, p) {
  const n = projectsUsing(t.name).length;
  return n > 1
    ? `<a class="tool-chip is-link" href="/projects/?tool=${encodeURIComponent(t.name)}&amp;from=${p.slug}" aria-label="${t.name}, see all ${n} projects built with it">${devicon(t.icon)}${t.name}<span class="tool-count" aria-hidden="true">${n}</span></a>`
    : `<span class="tool-chip">${devicon(t.icon)}${t.name}</span>`;
}

const devicon = name => name && name.startsWith('/') ? `<img src="${name}" alt="">`
  : name
  ? `<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${name}/${name}-original.svg" alt="">`
  : '<span class="tool-dot" aria-hidden="true">◇</span>';
const arrow = (c = '↗') => `<span class="arrow" aria-hidden="true">${c}</span>`;

export function findProject(slug) {
  return projectData.find(p => p.slug === slug);
}

function sectionHead(kicker, title, side = '') {
  return `<header class="p-head">
      <div><span class="label">${kicker}</span><h2 class="sec-title p-title">${title}</h2></div>
      ${side ? `<p class="p-side">${side}</p>` : ''}
    </header>`;
}

export function renderProjectPage(p) {
  const withPages = projectData.filter(x => x.slug);
  const i = withPages.indexOf(p);
  const prev = withPages[(i - 1 + withPages.length) % withPages.length];
  const next = withPages[(i + 1) % withPages.length];
  const [line1, line2] = p.titleLines || [p.title, ''];

  const e = p.embed;
  const ctas = [
    e && e.kind !== 'site' ? `<a class="btn btn-play" href="#play">${e.cta} ${arrow('▶')}</a>` : '',
    p.link ? `<a class="btn btn-outline" href="${p.link}" target="_blank" rel="noopener">${p.linkLabel || 'Live site'} ${arrow()}</a>` : '',
    !e && !p.link ? `<a class="btn btn-solid" href="/projects">All projects ${arrow()}</a>` : ''
  ].join('');

  let embedSection = '';
  if (e) {
    const src = e.kind === 'video' ? `https://www.youtube-nocookie.com/embed/${e.url}?rel=0` : e.url;
    const openUrl = e.kind === 'video' ? `https://youtu.be/${e.url}` : e.url;
    const barTitle = e.kind === 'site' ? e.url.replace(/^https?:\/\//, '').replace(/\/$/, '') : p.title;
    const hintBelow = {
      game: 'Click inside the game first so it can read your keyboard.',
      site: 'This is the real site running inside the page. Use the ↗ button to open it in its own tab.',
      video: ''
    }[e.kind];
    embedSection = `
    <section class="p-section" id="play">
      <div class="wrap">
        ${sectionHead(e.kicker, e.heading, e.hint || '')}
        <div class="game-shell shell-${e.kind}">
          <div class="game-shell-bar">
            <span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="game-shell-title">${barTitle}</span>
            <span class="game-shell-actions">
              <a class="icon-btn" href="${openUrl}" target="_blank" rel="noopener" aria-label="Open in a new tab" title="Open in new tab">↗</a>
              <button class="icon-btn" type="button" id="game-fullscreen" aria-label="Full screen" title="Full screen">⤢</button>
            </span>
          </div>
          <div class="game-stage stage-${e.kind}" id="game-stage" data-kind="${e.kind}">
            <iframe id="game-frame" src="${src}" title="${p.title}${e.kind === 'video' ? ' video' : e.kind === 'game' ? ', playable game' : ' live site'}"
              allow="fullscreen; autoplay; gamepad; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
          </div>
        </div>
        ${hintBelow ? `<p class="game-hint">${hintBelow}</p>` : ''}
      </div>
    </section>`;
  }

  return `
  <main class="project-page" id="top">
    <nav class="wrap breadcrumb" aria-label="Breadcrumb">
      <ol>
        <li><a href="/">Home</a></li>
        <li><a href="/projects">Projects</a></li>
        <li><span aria-current="page">${p.title}</span></li>
      </ol>
    </nav>

    <section class="p-hero">
      <div class="wrap p-hero-grid">
        <div>
          <span class="label p-eyebrow">${[p.label, p.type, p.date || p.year].filter(Boolean).join(' · ')}</span>
          <h1 class="p-hero-title"><span>${line1}</span><span class="accent">${line2}</span></h1>
          <p class="p-hero-desc">${p.desc}</p>
          <div class="chips">${p.tags.map(t => `<span class="chip">${t}</span>`).join('')}</div>
          <div class="p-ctas">${ctas}</div>
        </div>
        ${coverFrame(p, { className: 'p-cover', large: true })}
      </div>
    </section>

    <section class="p-section">
      <div class="wrap">
        ${sectionHead('The project', 'Overview')}
        <div class="p-overview">
          <div class="p-overview-text">${(p.overview || []).map(t => `<p>${t}</p>`).join('')}</div>
          <dl class="p-facts">${(p.facts || []).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
        </div>
      </div>
    </section>

    <section class="p-section">
      <div class="wrap">
        ${sectionHead('How it works', p.basicsTitle || 'How it works')}
        <div class="p-cards">
          ${(p.basics || []).map(b => `<article class="bracket p-card"><span class="p-icon">${icon(b.icon)}</span><h3>${b.title}</h3><p>${b.text}</p></article>`).join('')}
        </div>
      </div>
    </section>

    ${(p.builtWith || []).length ? `<section class="p-section">
      <div class="wrap">
        ${sectionHead('Stack', 'Built with')}
        <div class="tool-chips">${(p.builtWith || []).map(t => toolChip(t, p)).join('')}</div>
      </div>
    </section>` : ''}

    ${embedSection}

    <section class="p-section p-more">
      <div class="wrap">
        ${sectionHead('Keep exploring', 'More projects')}
        <div class="p-next${prev === next ? ' single' : ''}">
          ${prev !== next ? `<a class="bracket p-next-card" href="${projectUrl(prev)}"><span class="label">${arrow('←')} Previous</span><strong>${prev.title}</strong></a>` : ''}
          ${next !== p ? `<a class="bracket p-next-card right" href="${projectUrl(next)}"><span class="label">Next project ${arrow('→')}</span><strong>${next.title}</strong></a>` : ''}
        </div>
        <a class="btn btn-outline p-all" href="/projects">Back to all projects ${arrow('↑')}</a>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="wrap footer-inner">
      <span>AZIM BIN RAMLE · PERSONAL PORTFOLIO</span>
      <span>UTeM · MELAKA, MALAYSIA</span>
      <a href="#top">Back to top ${arrow('↑')}</a>
    </div>
  </footer>`;
}

export function initProjectPage(p) {
  document.title = `${p.title} | Azim Ramle`;
  loadPhotos();
  popIn();
  const frame = document.querySelector('#game-frame');
  const stage = document.querySelector('#game-stage');
  if (frame && stage) {
    // The game is a fixed-size handheld (about 400 × 740). On narrow screens, scale it down to fit.
    const GAME_W = 420, GAME_H = 760;
    const fit = () => {
      if (stage.dataset.kind !== 'game') return;
      if (document.fullscreenElement === stage) { frame.style.cssText = ''; return; }
      const k = Math.min(1, stage.clientWidth / GAME_W);
      if (k < 1) {
        frame.style.width = `${GAME_W}px`;
        frame.style.height = `${GAME_H}px`;
        frame.style.transform = `scale(${k})`;
        stage.style.height = `${GAME_H * k}px`;
      } else {
        frame.style.cssText = '';
        stage.style.height = '';
      }
    };
    fit();
    window.addEventListener('resize', fit);
    document.addEventListener('fullscreenchange', fit);
    document.querySelector('#game-fullscreen').addEventListener('click', () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else stage.requestFullscreen?.().then(() => frame.focus()).catch(() => {});
    });
    frame.addEventListener('load', () => { if (location.hash === '#play') frame.focus(); });
  }
  scrollToHash();
}

// Shown for any address that isn't a page (e.g. a mistyped project link)
export function renderNotFound(isProject = false) {
  document.title = 'Page not found | Azim Ramle';
  const back = isProject ? ['/projects', 'Back to projects'] : ['/', 'Go to the home page'];
  return `<main class="project-page"><section class="p-hero"><div class="wrap">
    <span class="label">404</span><h1 class="p-hero-title"><span>${isProject ? 'Project' : 'Page'}</span><span class="accent">not found</span></h1>
    <p class="p-hero-desc">${isProject ? 'That project page doesn’t exist.' : 'There’s no page at this address.'}</p>
    <a class="btn btn-solid" href="${back[0]}">${back[1]} <span class="arrow" aria-hidden="true">↗</span></a>
  </div></section></main>`;
}
