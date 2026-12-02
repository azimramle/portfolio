import content from './portfolio-content.html?raw';
import './styles.css';
import { initInteractions } from './interactions.js';
import { findProject, renderProjectPage, initProjectPage, renderNotFound } from './project-page.js';
import { renderAchievementsPage, initAchievementsPage } from './pages.js';
import { runIntro } from './intro.js';
import { applyAsciiBackground, asciiTrail } from './effects.js';
import { routePath, withBase } from './base.js';
import { sectionPages, redirectOldHash, setupSectionPage, setupHome, setupSharedNav } from './sections.js';

// Simple routing:
//   /projects/<slug>  -> that project's page
//   /achievements     -> achievements story page
//   /about, /education, /skills, /projects, /qualities, /contact -> one section each
//   /                 -> home page
//   anything else     -> "page not found"
let path = routePath();
const moved = redirectOldHash(path);
if (moved) path = '/' + moved;
const sectionId = sectionPages.find(id => path === '/' + id);
const projectMatch = path.match(/^\/projects\/([^/]+)$/);
const project = projectMatch ? findProject(projectMatch[1]) : null;

function route() {
  if (projectMatch) {
    return project
      ? { html: renderProjectPage(project), init: () => initProjectPage(project) }
      : { html: renderNotFound(true), init: () => {} };
  }
  if (path === '/achievements') return { html: renderAchievementsPage(), init: initAchievementsPage };
  if (sectionId) return { html: content, init: () => { setupSectionPage(sectionId); initInteractions(); } };
  if (path !== '/') return { html: renderNotFound(), init: () => {} };
  return { html: content, init: () => { setupHome(); initInteractions(); }, home: true };
}
const page = route();

// Pages built outside portfolio-content.html (projects, achievements, not found)
// get the same floating nav bar as the rest of the site
if (!page.html.includes('class="floatbar"')) page.html = content.slice(0, content.indexOf('<main')) + page.html;

// Put the page on screen, then start its interactions
document.getElementById('root').innerHTML = withBase(page.html);
try {
  setupSharedNav(path);
  page.init();
  if (page.home) asciiTrail(document.querySelector('.hero'));
} catch (error) {
  console.error('Some portfolio interactions could not start:', error);
} finally {
  if (!page.home) document.querySelectorAll('main section').forEach(s => s.classList.add('is-visible'));
}

// ASCII pattern background on every page
applyAsciiBackground();

// Intro animation on the first visit to the home page (plays over the page, then reveals it)
runIntro();
