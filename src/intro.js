// ==========================================================
// "Agentic build" intro: an AI agent's cursor moves around the home page and
// places each element one by one (logo, menu, name, details, photo, cards, button).
// Each element appears as a dashed outline first, then fills in.
//  - Home page only, once per browser visit (session). Add ?intro to the URL to replay it.
//  - Skip button, Esc / Enter, or click anywhere to skip.
//  - People who turn off animations (prefers-reduced-motion) skip it entirely.
// ==========================================================

const KEY = 'azim-intro-seen';

// What the agent builds, in order. Hidden or missing elements are skipped automatically.
const STEPS = [
  ['.floatbar .wordmark', 'Logo'],
  ['.floatbar .nav', 'Navigation'],
  ['.floatbar .menu-button', 'Menu'],
  ['.floatbar .pill-btn', 'Contact button'],
  ['.hero-name span:nth-child(1)', 'Name'],
  ['.hero-name span:nth-child(2)', 'Name'],
  ['.hero-name span:nth-child(3)', 'Name'],
  ['.hero-facts', 'Details'],
  ['.portrait', 'Photo'],
  ['.hero-right .info-card:nth-of-type(1)', 'Currently'],
  ['.hero-right .info-card:nth-of-type(2)', 'Latest project'],
  ['.hero-right .info-card:nth-of-type(3)', 'At a glance'],
  ['.hero-right .btn', 'View projects']
];

const CURSOR_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2l15 11.5-6.6 1.1 3.9 7.3-3 1.6-3.9-7.4L4 21z" fill="#0b1028" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`;

function shouldPlay() {
  const path = location.pathname.replace(/\/+$/, '') || '/';
  if (path !== '/') return false;
  const forced = new URLSearchParams(location.search).has('intro');
  if (forced) return true;
  if (location.hash) return false; // arriving at a section link: go straight there
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
  try { if (sessionStorage.getItem(KEY)) return false; } catch { /* storage blocked: still play */ }
  return true;
}

const wait = ms => new Promise(r => setTimeout(r, ms));
const nextFrame = () => new Promise(r => requestAnimationFrame(() => r()));

async function waitForHero() {
  for (let i = 0; i < 120; i++) {
    if (document.querySelector('.hero-name')) return true;
    await nextFrame();
  }
  return false;
}

export async function runIntro() {
  if (!shouldPlay()) return;
  try { sessionStorage.setItem(KEY, '1'); } catch { /* ignore */ }

  const html = document.documentElement;
  html.classList.add('intro-building', 'intro-lock');
  if (!(await waitForHero())) { html.classList.remove('intro-building', 'intro-lock'); return; }
  window.scrollTo(0, 0);

  // Pick the elements that are actually visible at this screen size
  const steps = STEPS
    .map(([sel, label]) => [document.querySelector(sel), label])
    .filter(([el]) => el && el.getClientRects().length && getComputedStyle(el).display !== 'none');
  steps.forEach(([el]) => el.classList.add('ib-hidden'));
  // Wait for fonts so the positions don't shift while the cursor moves
  await Promise.race([document.fonts?.ready, wait(500)]);

  const layer = document.createElement('div');
  layer.className = 'ib-layer';
  layer.innerHTML = `
    <div class="ib-status" role="status" aria-live="polite">
      <span class="ib-pulse" aria-hidden="true"></span>
      <span class="ib-state">Website is being built…</span>
      <span class="ib-count">0 / ${steps.length}</span>
    </div>
    <button class="ib-skip" type="button">Skip intro <span aria-hidden="true">→</span></button>
    <div class="ib-cursor" aria-hidden="true">${CURSOR_SVG}<span class="ib-tag"></span></div>`;
  document.body.appendChild(layer);
  const cursor = layer.querySelector('.ib-cursor');
  const tag = layer.querySelector('.ib-tag');
  const count = layer.querySelector('.ib-count');
  const state = layer.querySelector('.ib-state');

  // Cursor starts near the bottom-right, like a real pointer entering the page
  let cx = innerWidth * 0.82, cy = innerHeight * 0.86;
  cursor.style.transform = `translate(${cx}px, ${cy}px)`;

  let skipped = false;
  const finish = () => {
    steps.forEach(([el]) => { el.classList.remove('ib-hidden'); el.classList.add('ib-in'); });
    layer.querySelectorAll('.ib-ghost').forEach(g => g.remove());
    layer.classList.add('ib-done');
    html.classList.remove('intro-lock');
    setTimeout(() => {
      layer.remove();
      html.classList.remove('intro-building');
      steps.forEach(([el]) => el.classList.remove('ib-in'));
    }, 650);
  };
  const skip = () => {
    if (skipped) return;
    skipped = true;
    document.removeEventListener('keydown', onKey);
    finish();
  };
  const onKey = e => { if (['Escape', 'Enter'].includes(e.key)) { e.preventDefault(); skip(); } };
  document.addEventListener('keydown', onKey);
  layer.querySelector('.ib-skip').addEventListener('click', skip);
  layer.addEventListener('click', e => { if (!e.target.closest('.ib-skip')) skip(); });

  await wait(250);
  for (let i = 0; i < steps.length; i++) {
    if (skipped) return;
    const [el, label] = steps[i];
    const r = el.getBoundingClientRect();
    // Aim at a point inside the element (a little left of centre, like grabbing it)
    const tx = r.left + Math.min(r.width * 0.42, 140);
    const ty = r.top + r.height * 0.55;
    const dist = Math.hypot(tx - cx, ty - cy);
    const travel = Math.max(200, Math.min(420, dist * 0.6));
    tag.textContent = label;
    cursor.style.transitionDuration = `${travel}ms`;
    cursor.style.transform = `translate(${tx}px, ${ty}px)`;
    cx = tx; cy = ty;
    // Dashed wireframe of the element appears while the cursor travels
    const ghost = document.createElement('div');
    ghost.className = 'ib-ghost';
    Object.assign(ghost.style, { left: `${r.left - 4}px`, top: `${r.top - 4}px`, width: `${r.width + 8}px`, height: `${r.height + 8}px` });
    ghost.innerHTML = `<span>${label}</span>`;
    layer.insertBefore(ghost, cursor);
    await wait(travel);
    if (skipped) return;
    // Click, then the element fills in and the wireframe fades
    cursor.classList.remove('click'); void cursor.offsetWidth; cursor.classList.add('click');
    el.classList.remove('ib-hidden');
    el.classList.add('ib-in');
    ghost.classList.add('fade');
    setTimeout(() => ghost.remove(), 500);
    count.textContent = `${i + 1} / ${steps.length}`;
    await wait(110);
  }
  if (skipped) return;
  state.textContent = 'Build complete';
  layer.classList.add('ib-complete');
  tag.textContent = 'Done ✓';
  await wait(700);
  if (!skipped) { skipped = true; document.removeEventListener('keydown', onKey); finish(); }
}
