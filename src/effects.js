// ==========================================================
// ASCII background pattern on every page + ASCII cursor trail on the home hero
// ==========================================================

const REDUCED = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// Characters get "denser" (. : - = + * # %) towards the centre of each soft cloud
const RAMP = ".:-=+*#%";
export async function applyAsciiBackground() {
  // One continuous ASCII pattern down the whole page. To keep scrolling smooth:
  //  - the faint light-section pattern is drawn at half resolution (it is only ~6% visible)
  //  - each dark section gets its own small image covering just that section
  const root = document.documentElement;
  let lastH = 0, lastW = 0, timer = 0, urls = [];

  const build = async () => {
    try {
      const pageH = Math.max(root.scrollHeight, innerHeight);
      const W = Math.max(320, root.clientWidth);
      const screen = innerHeight;
      // Clouds placed down the page, alternating sides (fixed seed = same look every visit)
      let seed = 11;
      const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const blobs = [];
      for (let y = screen * 0.08, i = 0; y < pageH + screen * 0.4; y += screen * (0.75 + rand() * 0.35), i++) {
        const right = i % 2 === 0;
        blobs.push({ px: (right ? 0.96 - rand() * 0.08 : 0.02 + rand() * 0.08) * W, py: y, rp: W * (0.3 + rand() * 0.22) });
      }
      const darks = [...document.querySelectorAll('.dark')];
      const jobs = [asciiFlow({ w: W, y0: 0, h: pageH, res: 0.5, cell: 11, color: 'rgba(22, 74, 110, 0.06)', blobs })];
      darks.forEach(el => {
        const top = el.getBoundingClientRect().top + scrollY;
        jobs.push(asciiFlow({ w: W, y0: top, h: el.offsetHeight, res: 1, cell: 11, color: 'rgba(170, 205, 235, 0.13)', blobs }));
      });
      const [light, ...darkUrls] = await Promise.all(jobs);
      urls.forEach(u => URL.revokeObjectURL(u));
      urls = [light, ...darkUrls];
      root.style.setProperty('--ascii-bg', `url(${light})`);
      root.style.setProperty('--bg-h', `${pageH}px`);
      darks.forEach((el, i) => el.style.setProperty('--sec-bg', `url(${darkUrls[i]})`));
      root.classList.add('has-ascii-bg');
      lastH = pageH; lastW = W;
    } catch (e) { /* keep the plain background */ }
  };

  const idle = fn => (window.requestIdleCallback ? requestIdleCallback(fn, { timeout: 1500 }) : setTimeout(fn, 200));
  idle(build);
  // Rebuild only when the page size really changes (photos loading, filters, resizing)
  const schedule = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (Math.abs(root.scrollHeight - lastH) > 200 || Math.abs(root.clientWidth - lastW) > 40) idle(build);
    }, 500);
  };
  new ResizeObserver(schedule).observe(document.body);
  addEventListener('resize', schedule);
}

function asciiFlow({ w, y0, h, res, cell, color, blobs }) {
  const c = document.createElement('canvas');
  c.width = Math.ceil(w * res); c.height = Math.ceil(h * res);
  const ctx = c.getContext('2d');
  ctx.scale(res, res);
  ctx.fillStyle = color;
  ctx.font = `500 ${cell - 1}px ui-monospace, Consolas, monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const smooth = t => t * t * (3 - 2 * t);
  const cw = cell * 0.62;
  // Rows are laid out in page coordinates so every section lines up into one continuous pattern
  const first = Math.floor(y0 / cell) * cell + cell / 2;
  for (let y = first; y < y0 + h; y += cell) {
    const near = blobs.filter(b => Math.abs(b.py - y) < b.rp);
    if (!near.length) continue;
    for (let x = cw / 2; x < w; x += cw) {
      let k = 0;
      for (const b of near) {
        const d = Math.hypot(x - b.px, y - b.py) / b.rp;
        k = Math.max(k, smooth(Math.max(0, Math.min(1, (1 - d) / 0.55))));
      }
      if (k < 0.06) continue;
      ctx.fillText(RAMP[Math.min(RAMP.length - 1, Math.floor(k * RAMP.length))], x, y - y0);
    }
  }
  return new Promise(res2 => c.toBlob(b => res2(b ? URL.createObjectURL(b) : ''), 'image/png'));
}

// ASCII trail: characters appear where the cursor moves over the hero, then fade away
const CHARS = '01<>/{}[]=+*#:;.-_~%@&';
export function asciiTrail(hero) {
  if (!hero || REDUCED() || !window.matchMedia?.('(hover: hover)').matches) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'ascii-trail';
  canvas.setAttribute('aria-hidden', 'true');
  hero.prepend(canvas);
  const ctx = canvas.getContext('2d');
  const CELL = 16, LIFE = 1100;
  const dpr = 1;
  let marks = [], running = false, lastCell = '';

  const size = () => {
    canvas.width = hero.clientWidth * dpr;
    canvas.height = hero.clientHeight * dpr;
    canvas.style.width = `${hero.clientWidth}px`;
    canvas.style.height = `${hero.clientHeight}px`;
  };
  size();
  new ResizeObserver(size).observe(hero);

  const draw = now => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = '600 13px ui-monospace, Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    marks = marks.filter(m => now - m.t < LIFE);
    for (const m of marks) {
      const age = (now - m.t) / LIFE;
      ctx.fillStyle = `rgba(22, 123, 133, ${0.55 * (1 - age)})`;
      // characters flicker through a few symbols as they fade, like a terminal
      const ch = age < 0.5 ? CHARS[(m.seed + Math.floor(age * 12)) % CHARS.length] : m.ch;
      ctx.fillText(ch, m.x, m.y);
    }
    if (marks.length) requestAnimationFrame(draw); else running = false;
  };

  hero.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = hero.getBoundingClientRect();
    const cx = Math.floor((e.clientX - r.left) / CELL), cy = Math.floor((e.clientY - r.top) / CELL);
    const key = `${cx},${cy}`;
    if (key === lastCell) return;
    lastCell = key;
    const now = performance.now();
    // the cell under the cursor plus a couple of random neighbours, for a soft scattered trail
    const cells = [[cx, cy], [cx + (Math.random() < .5 ? -1 : 1), cy], [cx, cy + (Math.random() < .5 ? -1 : 1)]];
    cells.forEach(([gx, gy], i) => {
      if (i && Math.random() < 0.45) return;
      const seed = Math.floor(Math.random() * CHARS.length);
      marks.push({ x: gx * CELL + CELL / 2, y: gy * CELL + CELL / 2, t: now - i * 60, seed, ch: CHARS[seed] });
    });
    if (marks.length > 260) marks.splice(0, marks.length - 260);
    if (!running) { running = true; requestAnimationFrame(draw); }
  });
}
