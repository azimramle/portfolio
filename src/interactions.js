// Behaviour for the home page and the section pages (/about, /projects ...).
// Each part only runs if its section is on the current page.
import { projectData, projectUrl, coverFrame, projectsUsing } from './projects.js';
import { achievements } from './achievements.js';
import { carouselHTML, initCarousels, mountCarousel } from './gallery.js';
import { hasImage, imageUrl, seriesNames } from './images.js';
import { certificates } from './certificates.js';
import { withBase, pageUrl } from './base.js';
import { WEB3FORMS_KEY, CONTACT_EMAIL } from './contact-config.js';

// Turn every <div data-carousel="name"> placeholder into a slideshow
function mountCarousels(root = document) {
  root.querySelectorAll('[data-carousel]').forEach(el => {
    el.outerHTML = carouselHTML(el.dataset.carousel, { alt: el.dataset.alt || '', fit: el.dataset.fit || 'cover', ratio: el.dataset.ratio || '4/3' });
  });
  initCarousels(root);
}

// Certificates grid: cert-1, cert-2 ... in public/images, titles from certificates.js
function renderCertificates() {
  const grid = document.querySelector('#cert-grid');
  if (!grid) return;
  const found = seriesNames('cert').map(name => {
    const info = certificates.find(c => c.file === name) || {};
    return { name, title: info.title || 'Certificate', issuer: info.issuer || '', date: info.date || '' };
  });
  if (!found.length) {
    grid.innerHTML = `<div class="cert-empty"><span aria-hidden="true">＋</span><strong>Certificates coming soon</strong></div>`;
    return;
  }
  // Certificates use the same slideshow as the photos
  grid.innerHTML = carouselHTML('certificates', { alt: 'Certificate', fit: 'contain', ratio: '16/9' });
  const car = grid.querySelector('.carousel');
  car.dataset.ready = '1';
  mountCarousel(car, found.map(c => c.name), { captions: found.map(c => [c.title, c.issuer, c.date].filter(Boolean).join(' · ')) });
}

// Photos: any element with data-photo="name" shows that photo from public/images
// (data-size="sm" uses the small copy); otherwise its placeholder stays.
export function loadPhotos(root = document) {
  root.querySelectorAll('[data-photo]').forEach(slot => {
    const name = slot.dataset.photo;
    if (!hasImage(name) || slot.classList.contains('has-photo')) return;
    const img = new Image();
    img.alt = slot.dataset.alt || '';
    img.decoding = 'async';
    if ('eager' in slot.dataset) img.fetchPriority = 'high'; else img.loading = 'lazy';
    img.onload = () => {
      // Keep any badge (e.g. the "Director" label); replace only the placeholder / illustration.
      slot.querySelectorAll('.portrait-placeholder,.photo-placeholder,svg').forEach(el => el.remove());
      slot.classList.add('has-photo');
    };
    img.src = imageUrl(name, slot.dataset.size || 'lg');
    slot.appendChild(img);
  });
}

// Jump to #id after the page content has been rendered (e.g. /achievements#hackathon).
export function scrollToHash() {
  if (!location.hash) return;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const go = () => {
    const target = document.querySelector(location.hash);
    if (!target) return;
    // Leave room for the floating nav bar on the project and achievements pages
    const inner = document.querySelector('main.project-page');
    const top = target.getBoundingClientRect().top + window.scrollY - (inner ? 96 : 0);
    window.scrollTo({ top, behavior: 'instant' });
  };
  // Run now, and again once fonts/images have loaded and the layout has settled.
  requestAnimationFrame(go);
  setTimeout(go, 250);
  if (document.readyState !== 'complete') window.addEventListener('load', go, { once: true });
  document.fonts?.ready.then(go);
}

function projectCard(p) {
  const page = projectUrl(p);
  // Website projects only get the Live site button; games and videos also get a Play/Watch button
  const play = p.embed && p.embed.kind !== 'site'
    ? `<a class="btn btn-play" href="${page}#play">${p.embed.cta} <span class="arrow" aria-hidden="true">▶</span></a>`
    : '';
  const details = `<a class="btn btn-solid" href="${page}">Details <span class="arrow" aria-hidden="true">↗</span></a>`;
  const live = p.link ? `<a class="btn btn-outline" href="${p.link}" target="_blank" rel="noopener">${p.linkLabel || 'Live site'} <span class="arrow" aria-hidden="true">↗</span></a>` : '';
  const artBlock = coverFrame(p, { className: 'project-art', tag: 'a', href: page });
  const title = `<a href="${page}">${p.title}</a>`;
  return `<article class="project">
    ${artBlock}
    <span class="label">${[p.label, p.date || p.year].filter(Boolean).join(' · ')}</span>
    <h3>${title}</h3>
    <p>${p.desc}</p>
    <div class="project-actions">${play}${details}${live}</div>
  </article>`;
}

export function initInteractions() {
  loadPhotos();
  mountCarousels();
  renderCertificates();
  const total = document.querySelector('#project-total');
  if (total) total.textContent = projectData.length;
  const achTotal = document.querySelector('#achievement-total');
  if (achTotal) achTotal.textContent = achievements.length;
  linkSkills();
  initProjectsGrid();
  initContactForm();

  // Reveal content as each section enters the viewport
  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
    }
  }, { threshold: 0.08 });
  document.querySelectorAll('main section').forEach(section => revealObserver.observe(section));
  popIn();
  scrollToHash();
}

// Skills page: a skill used in any project becomes a link to those projects
function linkSkills() {
  document.querySelectorAll('#skills .tool-chip').forEach(chip => {
    const name = [...chip.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim();   // text only, not the icon
    const n = projectsUsing(name).length;
    if (!n) return;
    const a = document.createElement('a');
    a.className = 'tool-chip is-link';
    a.href = `${pageUrl('/projects/')}?tool=${encodeURIComponent(name)}&from=skills`;
    a.innerHTML = chip.innerHTML + `<span class="tool-count" aria-hidden="true">${n}</span>`;
    a.setAttribute('aria-label', `${name}, see ${n} project${n > 1 ? 's' : ''} built with it`);
    chip.replaceWith(a);
  });
}

// Projects page: filter buttons + project cards
function initProjectsGrid() {
  const grid = document.querySelector('#project-grid');
  const count = document.querySelector('#count');
  if (!grid) return;

  // /projects?tool=Java shows only the projects built with that tool (from the Skills page)
  const params = new URLSearchParams(location.search);
  let tool = params.get('tool');
  const from = params.get('from');   // "skills", or the project page the visitor came from
  const crumbs = document.querySelector('#projects .section-crumb ol');
  const plainCrumbs = crumbs?.innerHTML;
  // Breadcrumb shows the way the visitor got here, e.g. Home / Skills / JavaScript projects
  function toolCrumbs() {
    if (!crumbs) return;
    if (!tool) { crumbs.innerHTML = plainCrumbs; return; }
    const fromProject = projectData.find(p => p.slug === from);
    const trail = [['Home', pageUrl('/')]];
    if (from === 'skills') trail.push(['Skills', pageUrl('/skills')]);
    else {
      trail.push(['Projects', pageUrl('/projects')]);
      if (fromProject) trail.push([fromProject.title, pageUrl(projectUrl(fromProject))]);
    }
    crumbs.replaceChildren(...trail.map(([text, href]) => {
      const li = document.createElement('li'), a = document.createElement('a');
      a.href = href; a.textContent = text; li.append(a); return li;
    }));
    const li = document.createElement('li'), cur = document.createElement('span');
    cur.setAttribute('aria-current', 'page'); cur.textContent = `${tool} projects`;
    li.append(cur); crumbs.append(li);
  }
  const note = document.createElement('p');
  note.className = 'tool-filter';
  note.setAttribute('aria-live', 'polite');
  grid.before(note);

  function renderProjects(filter = 'All') {
    const items = tool ? projectsUsing(tool) : projectData.filter(p => filter === 'All' || p.type === filter);
    count.textContent = `Showing ${items.length} of ${projectData.length}`;
    note.hidden = !tool;
    toolCrumbs();
    if (tool) {
      note.innerHTML = `<span>Projects built with <strong></strong></span><button type="button" class="tool-filter-clear">Show all projects <span aria-hidden="true">×</span></button>`;
      note.querySelector('strong').textContent = tool;
      note.querySelector('button').addEventListener('click', () => pickFilter(document.querySelector('[data-filter="All"]')));
      document.querySelectorAll('[data-filter]').forEach(x => x.setAttribute('aria-pressed', 'false'));
    }
    grid.innerHTML = withBase(items.map(projectCard).join(''));
    loadPhotos(grid);
    popIn(grid);
  }
  renderProjects();
  // Hide filter buttons that have no projects (e.g. Design until posters are added)
  document.querySelectorAll('[data-filter]').forEach(b => {
    if (b.dataset.filter !== 'All' && !projectData.some(p => p.type === b.dataset.filter)) b.remove();
  });

  function pickFilter(b) {
    if (tool) { tool = null; history.replaceState(null, '', location.pathname); }
    document.querySelectorAll('[data-filter]').forEach(x => x.setAttribute('aria-pressed', 'false'));
    b.setAttribute('aria-pressed', 'true');
    renderProjects(b.dataset.filter);
  }
  document.querySelectorAll('[data-filter]').forEach(b => b.addEventListener('click', () => pickFilter(b)));
}

// Contact form: sends through Web3Forms when a key is set (contact-config.js),
// otherwise opens the visitor's email app with the message filled in
function initContactForm() {
  const form = document.querySelector('#contact-form');
  if (!form) return;
  const msg = document.querySelector('#message');
  msg.addEventListener('input', () => { document.querySelector('#chars').textContent = `${msg.value.length} / 300`; });
  const status = document.querySelector('#status');
  const sendBtn = form.querySelector('button[type="submit"]');
  const setStatus = (text, kind = '') => { status.textContent = text; status.dataset.kind = kind; };
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const name = form.querySelector('#name').value.trim();
    const email = form.querySelector('#email').value.trim();
    const subject = form.querySelector('#subject').value;
    const message = msg.value.trim();
    if (form.querySelector('#botcheck')?.checked) return;   // spam bots tick the hidden box

    if (!WEB3FORMS_KEY) {
      const body = `${message}\n\n— ${name} (${email})`;
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`[Portfolio] ${subject}`)}&body=${encodeURIComponent(body)}`;
      setStatus('Your email app should open with the message ready. Just press Send there.', 'ok');
      return;
    }

    sendBtn.disabled = true;
    setStatus('Sending your message…', 'busy');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `[Portfolio] ${subject}`,
          from_name: name,
          name, email, message,
          topic: subject
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) throw new Error(data.message || 'Send failed');
      form.reset();
      document.querySelector('#chars').textContent = '0 / 300';
      setStatus(`Thanks, ${name}! Your message has been sent. I’ll reply to ${email} soon.`, 'ok');
    } catch (err) {
      setStatus(`Sorry, the message couldn’t be sent. Please try again, or email me at ${CONTACT_EMAIL}.`, 'error');
    } finally {
      sendBtn.disabled = false;
    }
  });

}

// Pop-in on scroll: cards, chips and headings fade up and grow into place one after another
const POP_TARGETS = '.sec-head, .p-head, .bracket, .project, .tool-chip, .about-copy, .contact-links, .chip, .frame.p-cover';
export function popIn(root = document) {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const els = [...root.querySelectorAll(POP_TARGETS)].filter(el => !el.closest('.hero') && !el.classList.contains('pop'));
  // Stagger siblings that share a parent (e.g. the chips inside one skill card)
  const counters = new Map();
  els.forEach(el => {
    const n = counters.get(el.parentElement) || 0;
    counters.set(el.parentElement, n + 1);
    el.style.setProperty('--pop-delay', `${Math.min(n * 70, 560)}ms`);
    el.classList.add('pop');
  });
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('popped'); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  els.forEach(el => io.observe(el));
}
