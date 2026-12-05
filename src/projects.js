import { imgAttrs, nameFromPath } from './images.js';
// ==========================================================
// All projects live here. Each one with a `slug` gets its own page at /projects/<slug>.
//
//   title / titleLines : card title, and the two-tone page title (second line is teal)
//   type               : Coursework / Personal / Freelance (used by the filters)
//   label / year / date: small label on the card, e.g. "Web game · Feb 2026"
//   desc               : short text used on the card and the page hero
//   overview           : paragraphs for the "Overview" section on the project page
//   facts              : small fact row under the overview
//   basics             : 3 "how it works" cards  { icon, title, text }
//                        icons: gamepad, target, layers, gauge, keyboard, save, server, cpu, text, film, users, image, brush, globe, camera
//   builtWith          : tool chips  { name, icon }  (icon = devicon name, a path like '/icons/x.svg', or '' for none)
//   image              : cover image (in public/images, or a full URL)
//   photo              : instead of image: a name in public/images, e.g. 'poster-1' finds poster-1.jpg/.png
//   fit                : 'contain' shows the whole picture (posters); default fills the frame
//   link               : live site (adds a "Live site" button)
//   linkLabel          : optional text for that button, e.g. 'View on GitHub'
//   embed              : optional section that shows the work inside the page:
//                        { kind: 'game' | 'video' | 'site', url, kicker, heading, hint, cta }
//                        'video' takes a YouTube video id as url.
// ==========================================================

const allProjects = [
  {
    slug: 'masakgram-prompt',
    crop: { zoom: 1, pos: 'center top' },
    type: 'Coursework',
    title: 'MasakGram Prompt',
    titleLines: ['MasakGram', 'Prompt'],
    year: '2026',
    date: 'Jul 2026',
    label: 'Java · Group project',
    desc: 'A Java client–server system that tests how well local language models pull ingredients and nutrition facts out of Malaysian cooking reel transcripts, comparing 5 models and 4 prompting techniques.',
    tags: ['Java', 'Local LLMs', 'Group project'],
    shape: 'food',
    image: '/images/masakgram.webp',
    link: 'https://github.com/noraimanhakimi15/MasakGramPrompt_Group2',
    linkLabel: 'View on GitHub',
    overview: [
      'MasakGram Prompt studies whether small language models running on a normal computer can read a Malaysian cooking reel’s transcript, often a mix of English and Malay, and turn it into a structured list of ingredients and nutrition facts.',
      'Our group built a Java client–server system around that question. A Swing dashboard sends batch jobs to a server, which prompts each model through Ollama, stores every result in MySQL, and compares it against hand-checked ground truth so the models and prompting techniques can be measured side by side. I worked on it as part of our group at UTeM’s Faculty of Information and Communication Technology.'
    ],
    facts: [['Type', 'Group coursework'], ['Year', '2026'], ['Role', 'Team member'], ['Faculty', 'FTMK, UTeM']],
    basicsTitle: 'How it works',
    basics: [
      { icon: 'server', title: 'Client–server', text: 'A Java Swing dashboard (Batch Run, Nutritional Fact Sheet, Data Export) talks to a multi-threaded Java server over sockets.' },
      { icon: 'cpu', title: '5 local LLMs × 4 prompts', text: 'Llama 3.2, Phi-4 mini, Qwen 2.5, Gemma SEA-LION and MedGemma run locally with Ollama, each tried with zero-shot, few-shot, chain-of-thought and structured-output prompts.' },
      { icon: 'target', title: 'Measured against ground truth', text: 'Results are saved in MySQL and checked against hand-labelled ingredients, with exact-match metrics and hallucination flags, then exported as CSV or JSON.' }
    ],
    builtWith: [{ name: 'Java', icon: 'java' }, { name: 'Java Swing', icon: '' }, { name: 'LangChain4j', icon: '' }, { name: 'Ollama', icon: '' }, { name: 'MySQL', icon: 'mysql' }, { name: 'Maven', icon: 'maven' }, { name: 'Git & GitHub', icon: 'github' }]
  },
  {
    slug: 'snake-game',
    type: 'Personal',
    title: 'Retro Snake Game',
    titleLines: ['Retro Snake', 'Game'],
    year: '2026',
    date: 'Feb 2026',
    label: 'Web game',
    desc: 'A retro take on the classic Snake game, styled like a handheld console. It has three speed modes, and the snake keeps getting faster as your score grows.',
    tags: ['JavaScript', 'Canvas', 'Arcade'],
    shape: 'kit',
    image: '/images/snake-game.webp',
    link: 'https://azimramle.github.io/snake-game/',
    embed: {
      kind: 'game',
      url: 'https://azimramle.github.io/snake-game/',
      kicker: 'Play',
      heading: 'Play it here',
      cta: 'Play now',
      hint: 'Use the arrow keys (or the on-screen D-pad) to steer. Eat the pink food to grow, and avoid the walls and your own tail. Switch between Normal, Hard and Pro to change the speed.'
    },
    overview: [
      'Snake: Reloaded is my take on the classic arcade game, built from scratch with HTML, CSS and JavaScript and published on GitHub Pages in February 2026.',
      'The whole game sits inside a retro handheld console made with CSS, with a glowing screen, mode buttons and a D-pad, so it can be played with a keyboard or by tapping on a phone.'
    ],
    facts: [['Type', 'Personal project'], ['Released', 'Feb 2026'], ['Platform', 'Web browser'], ['Hosted on', 'GitHub Pages']],
    basicsTitle: 'Game basics',
    basics: [
      { icon: 'gamepad', title: 'Game loop', text: 'The game updates and redraws the board on a timer, moving the snake one tile at a time.' },
      { icon: 'target', title: 'Collision detection', text: 'Hitting a wall or your own tail ends the run, and touching the food makes the snake grow.' },
      { icon: 'gauge', title: 'Levels & speed', text: 'Normal, Hard and Pro set the starting speed, and the snake speeds up every two points.' }
    ],
    builtWith: [{ name: 'HTML', icon: 'html5' }, { name: 'CSS', icon: 'css3' }, { name: 'JavaScript', icon: 'javascript' }, { name: 'Canvas API', icon: '' }, { name: 'GitHub Pages', icon: 'github' }]
  },
  {
    slug: 'signboard-classifier',
    crop: { zoom: 1.2, pos: 'center top' },
    type: 'Coursework',
    title: 'Signboard Classifier',
    titleLines: ['Signboard', 'Classifier'],
    year: '2026',
    date: 'Jun 2026',
    label: 'AI · Group project',
    desc: 'A web app that recognises Malaysian road signboards from a photo, using an image model our group trained with Teachable Machine.',
    tags: ['Artificial Intelligence', 'Teachable Machine', 'Group project'],
    shape: 'screen',
    image: '/images/signboard-classifier.webp',
    link: 'https://azimazizul.github.io/Signboard-Classifier/',
    embed: {
      kind: 'site',
      url: 'https://azimazizul.github.io/Signboard-Classifier/',
      kicker: 'Try it',
      heading: 'Try it here',
      cta: 'Try it',
      hint: 'Click one of the sample signboards, or upload your own photo, and the model will tell you which sign it is.'
    },
    overview: [
      'Signboard Classifier was our group’s final project for the Artificial Intelligence subject. The goal was road safety: an app that can look at a photo of a signboard and recognise what it means.',
      'We trained a custom image model with Google’s Teachable Machine, using an average of over 600 sample images per sign, then ran it in the browser with TensorFlow.js. It currently recognises four signs: Bonggol (road bump), Awas (general warning), Jalan Sehala (one way) and Dilarang Masuk (no entry).'
    ],
    facts: [['Type', 'Group coursework'], ['Subject', 'Artificial Intelligence'], ['Year', '2026'], ['Hosted on', 'GitHub Pages']],
    basicsTitle: 'How it works',
    basics: [
      { icon: 'image', title: 'Training data', text: 'The model was trained on an average of 600+ photos for each of the four signboards.' },
      { icon: 'cpu', title: 'Teachable Machine model', text: 'Teachable Machine produced the image model, which runs directly in the browser with TensorFlow.js.' },
      { icon: 'camera', title: 'Upload & classify', text: 'Upload a photo or click a sample, and the app shows which signboard the model thinks it is.' }
    ],
    builtWith: [{ name: 'Teachable Machine', icon: '' }, { name: 'TensorFlow.js', icon: 'tensorflow' }, { name: 'HTML', icon: 'html5' }, { name: 'CSS', icon: 'css3' }, { name: 'JavaScript', icon: 'javascript' }, { name: 'GitHub Pages', icon: 'github' }]
  },
  {
    slug: 'plato-cyber-cafe',
    type: 'Coursework',
    title: 'Plato Cyber Café',
    titleLines: ['Plato', 'Cyber Café'],
    year: '2026',
    date: 'Jun 2026',
    label: 'Data Communication · Group project',
    desc: 'A landing page for a mock-up cyber café management system, built by our group for the Data Communication subject and published on GitHub Pages.',
    tags: ['Web', 'Landing page', 'Group project'],
    shape: 'web',
    image: '/images/cyber-cafe.webp',
    link: 'https://azimazizul.github.io/CyberCafe/',
    embed: {
      kind: 'site',
      url: 'https://azimazizul.github.io/CyberCafe/',
      kicker: 'Live preview',
      heading: 'See it live',
      cta: 'Live preview',
      hint: 'Scroll inside the preview to explore the café’s offerings, the rent-a-PC section, the team and the contact details.'
    },
    overview: [
      'Plato Cyber Café is a made-up gaming and workspace café in Durian Tunggal, Melaka. For our Data Communication group project, we created the landing page for its cyber café management system.',
      'The page presents the café’s gaming stations, open workspace PCs, monthly membership and PC rental, along with the team and contact details. My role in the team was Marketing, and I developed the website page.'
    ],
    facts: [['Type', 'Group coursework'], ['Subject', 'Data Communication'], ['My role', 'Marketing · website'], ['Hosted on', 'GitHub Pages']],
    basicsTitle: 'What’s inside',
    basics: [
      { icon: 'gamepad', title: 'Offerings & pricing', text: 'Cards for gaming stations, open workspace PCs and a monthly membership, each with hourly and day-pass prices.' },
      { icon: 'server', title: 'Rent a PC', text: 'A section promoting hourly, daily or monthly rental of high-performance PCs for gaming or work.' },
      { icon: 'users', title: 'Team & contact', text: 'Introduces the café team and gives the address, email, phone number and opening hours.' }
    ],
    builtWith: [{ name: 'HTML', icon: 'html5' }, { name: 'CSS', icon: 'css3' }, { name: 'JavaScript', icon: 'javascript' }, { name: 'GitHub Pages', icon: 'github' }]
  },
  {
    slug: 'penguins-birthday',
    crop: { zoom: 1.07, pos: 'center' },
    type: 'Coursework',
    title: 'The Story of Penguin’s Birthday',
    titleLines: ['Penguin’s', 'Birthday'],
    year: '2025',
    date: 'Jan 2025',
    label: 'Animation · Year 1',
    desc: 'A 2D animated short made in Adobe Animate by our group of six for our first-year multimedia subject. It was my first experience with animation.',
    tags: ['Adobe Animate', 'Animation', 'Group project'],
    shape: 'kit',
    image: 'https://i.ytimg.com/vi/pgDMUw5MlSM/maxresdefault.jpg',
    link: 'https://thestoryofpenguinbirthday.carrd.co/',
    embed: {
      kind: 'video',
      url: 'pgDMUw5MlSM',
      kicker: 'Watch',
      heading: 'Watch the animation',
      cta: 'Watch now',
      hint: 'Our final animation for BITM 1113, the full story of Penguin’s birthday.'
    },
    overview: [
      'Penguin feels sad when his friends Dino and Min-Bot forget his birthday. He turns to Clock-Bot, a time-travelling robot, who gives him a choice: forgive them or rewind time. Penguin chooses to rewind, and the time loop starts causing trouble for everyone.',
      'This was our first-year group project for BITM 1113, and my first time developing an animation. Each of us was credited with a character, and mine was Clock-Bot. I also developed the project website on Carrd, which presents the cast, the storyboard, the behind-the-scenes and the final video.'
    ],
    facts: [['Type', 'Group coursework (6 members)'], ['Subject', 'BITM 1113, Year 1'], ['My part', 'Clock-Bot · project website'], ['Released', 'Jan 2025']],
    basicsTitle: 'How we made it',
    basics: [
      { icon: 'text', title: 'Storyboard', text: 'We planned the story of friendship, forgiveness and a time loop, scene by scene, before animating.' },
      { icon: 'film', title: 'Animation', text: 'The characters and scenes were animated frame by frame in Adobe Animate.' },
      { icon: 'globe', title: 'Project site', text: 'A Carrd site presents the cast, the storyboard, behind-the-scenes and the final video on YouTube.' }
    ],
    builtWith: [{ name: 'Adobe Animate', icon: '/icons/adobe-animate.svg' }, { name: 'YouTube', icon: '' }, { name: 'Carrd', icon: '' }]
  },
  {
    slug: 'snooze',
    crop: { zoom: 1.1, pos: 'center 80%' },
    type: 'Coursework',
    title: 'Snooze',
    titleLines: ['Snooze', 'Brand & Merch'],
    year: '2024',
    date: '2024',
    label: 'Multimedia · Year 1',
    desc: 'Our own product brand, created for a first-year multimedia project. We designed the visuals in Adobe Photoshop and built a promotional site for the brand and its merchandise.',
    tags: ['Adobe Photoshop', 'Branding', 'Group project'],
    shape: 'web',
    image: '/images/snooze.webp',
    link: 'https://azimramle.wixsite.com/snooze',
    embed: {
      kind: 'site',
      url: 'https://azimramle.wixsite.com/snooze',
      kicker: 'Live preview',
      heading: 'See it live',
      cta: 'Live preview',
      hint: 'Scroll inside the preview to see the promo video, the merchandise and the design background.'
    },
    overview: [
      'Snooze is a made-up lifestyle brand inspired by the alarm clock’s ticking and the energy of hardcore metal, with the tagline “Thrash the Night, Rise with Might.” It was our second project for the Multimedia subject in first year (2024), where we created our own product.',
      'We designed the brand and its merchandise in Adobe Photoshop: the Wakebreaker Tee, Overclock Snapback, ChronoPiercer Pen, Timebomb Decals and the Reawakening Kit. We then promoted them on a website with a promo video, a merch catalogue, and notes on the font, colour palette and design inspiration.'
    ],
    facts: [['Type', 'Group coursework'], ['Subject', 'Multimedia, Year 1'], ['Main tool', 'Adobe Photoshop'], ['Promo site', 'Wix']],
    basicsTitle: 'The brand',
    basics: [
      { icon: 'brush', title: 'Visual identity', text: 'The bold Black Destroy typeface and a black, brown, red, grey and yellow palette give Snooze a raw, metal-inspired look.' },
      { icon: 'layers', title: 'Merchandise', text: 'A tee, snapback, pen, decals and a combo kit, each designed and mocked up in Photoshop with its own name and price.' },
      { icon: 'globe', title: 'Promo website', text: 'A site with a promo video, the merch catalogue, the design background and the story behind the brand.' }
    ],
    builtWith: [{ name: 'Adobe Photoshop', icon: 'photoshop' }, { name: 'Wix', icon: '' }]
  },
  {
    slug: 'ptptn-infographic',
    type: 'Design',
    title: 'PTPTN Research Poster',
    titleLines: ['PTPTN Research', 'Poster'],
    year: '',
    label: 'Poster · Group project',
    desc: '“Pandangan Mahasiswa UTeM terhadap PTPTN”: a group research poster on how UTeM students view their PTPTN study loan when it comes to managing daily spending at university.',
    tags: ['Infographic', 'Survey research', 'Group project'],
    shape: 'screen',
    photo: 'poster-1',
    fit: 'contain',
    link: '',
    overview: [
      'For the course Falsafah dan Isu Semasa (BLHW1762) at FTMK, UTeM, our group studied how students see their PTPTN loan in terms of daily spending at university, and presented the research as an infographic.',
      'We collected responses with a Google Form survey and analysed them quantitatively. The infographic covers the introduction, research objectives, method, findings shown as charts and tables, and our conclusions. I was a group member, and the group was led by Ahmad Faiz Fitri bin Mohd Firdaus.'
    ],
    facts: [['Type', 'Research poster (group)'], ['Course', 'Falsafah dan Isu Semasa (BLHW1762)'], ['Faculty', 'FTMK, UTeM'], ['My role', 'Group member']],
    basicsTitle: 'What it covers',
    basics: [
      { icon: 'target', title: 'Research objectives', text: 'Understanding students’ views on managing their PTPTN loan for daily spending, how it affects them, and what steps they take.' },
      { icon: 'text', title: 'Quantitative survey', text: 'A Google Form questionnaire, with the results summarised in tables and pie charts by gender, age, race, faculty and year of study.' },
      { icon: 'layers', title: 'Findings & advice', text: 'Practical suggestions from the study: prioritise spending, think before buying, buy within your means and look for side income.' }
    ],
    builtWith: []
  },
  {
    slug: 'rugby-infographic',
    type: 'Design',
    title: 'Rugby Infographic Poster',
    titleLines: ['Rugby Infographic', 'Poster'],
    year: '',
    label: 'Poster',
    desc: '“Permainan Ragbi: 15 Sebelah & 7 Sebelah”: an infographic poster that explains the two main formats of rugby, 15-a-side and 7-a-side, and how they differ in team size, match time and scoring.',
    tags: ['Infographic', 'Rugby', 'Graphic design'],
    shape: 'kit',
    photo: 'poster-2',
    fit: 'contain',
    link: '',
    overview: [
      'Rugby is a sport I played at school, so I designed an infographic in Bahasa Melayu that introduces the game and compares its two most common formats side by side.',
      'Action photos of players are set on a bold red and black brush-stroke background, and the content is based on information from World Rugby and the Malaysia Rugby Union.'
    ],
    facts: [['Type', 'Infographic poster'], ['Topic', 'Rugby 15s & 7s'], ['Language', 'Bahasa Melayu'], ['Sources', 'World Rugby · Malaysia Rugby']],
    basicsTitle: 'What it covers',
    basics: [
      { icon: 'users', title: 'Rugby 15-a-side', text: 'Two teams of 15 players, 80 minutes split into two 40-minute halves, with points from tries, conversions, penalties and drop goals.' },
      { icon: 'gauge', title: 'Rugby 7-a-side', text: 'A faster version with seven players a side and 7-minute halves, built around speed and open attacking play.' },
      { icon: 'brush', title: 'Visual design', text: 'A split layout compares the two formats, with cut-out action photos and a strong red and black colour scheme.' }
    ],
    builtWith: []
  }
];

// Does a "Built with" entry match a skill? ("Git" matches "Git & GitHub", "Java" doesn't match "JavaScript")
const words = s => s.toLowerCase().split(/[^a-z0-9+#.]+/).filter(Boolean);
export function usesTool(p, tool) {
  const t = tool.toLowerCase();
  return (p.builtWith || []).some(b => b.name.toLowerCase() === t || (!t.includes(' ') && words(b.name).includes(t)));
}

// Projects marked hidden (e.g. posters waiting for their files) are left off the site
export const projectData = allProjects.filter(p => !p.hidden);

export function illustration(type) {
  const shapes = {
    food: '<circle cx="160" cy="90" r="57" fill="#f9f4e8" stroke="#52776d" stroke-width="4"/><circle cx="160" cy="90" r="43" fill="#e7d8b4"/><path d="M134 88c18-20 33 17 58-3m-57 22c16 13 35-12 53 1" fill="none" stroke="#c86c43" stroke-width="7" stroke-linecap="round"/><circle cx="145" cy="75" r="6" fill="#78a36e"/><circle cx="174" cy="105" r="6" fill="#78a36e"/>',
    screen: '<rect x="58" y="28" width="204" height="124" rx="13" fill="#f9fbfb" stroke="#516a72" stroke-width="3"/><rect x="73" y="43" width="174" height="24" rx="6" fill="#398e95"/><rect x="74" y="78" width="72" height="58" rx="6" fill="#cadfdd"/><rect x="158" y="80" width="82" height="10" rx="5" fill="#d5dede"/><rect x="158" y="98" width="68" height="10" rx="5" fill="#d5dede"/>',
    kit: '<path d="m159 24-28 20 8 32-20 23 21 29 37-6 37 6 21-29-20-23 8-32-28-20-18 13z" fill="#c8d8ce" stroke="#52776d" stroke-width="3"/><circle cx="177" cy="68" r="15" fill="#e9a05e"/><path d="m156 100-35 22m78-22 35 22" stroke="#52776d" stroke-width="7" stroke-linecap="round"/>',
    web: '<rect x="52" y="25" width="210" height="132" rx="13" fill="#f8faf6" stroke="#516a72" stroke-width="3"/><rect x="67" y="40" width="180" height="24" rx="5" fill="#398e95"/><rect x="69" y="75" width="73" height="66" rx="5" fill="#cadfdd"/><rect x="153" y="78" width="78" height="9" rx="4" fill="#d5dede"/><rect x="153" y="96" width="67" height="9" rx="4" fill="#d5dede"/>'
  };
  return `<svg viewBox="0 0 320 180" aria-hidden="true">${shapes[type] || shapes.screen}</svg>`;
}

export const projectsUsing = tool => projectData.filter(p => usesTool(p, tool));

export const projectUrl = p => `/projects/${p.slug}`;

// One identical "screen" frame for every project picture (cards and project pages).
// Optional per-project `crop: { zoom, pos }` trims margins inside a screenshot without changing the frame.
export function coverFrame(p, { className = '', tag = 'div', href = '', large = false } = {}) {
  const idx = projectData.indexOf(p) + 1;
  const vars = `--zoom:${p.crop?.zoom || 1};--pos:${p.crop?.pos || 'center top'}`;
  const photo = p.image ? '' : ` data-photo="${p.photo || `project-${idx}`}" data-alt="${p.title}" data-size="${large ? 'lg' : 'sm'}"${large ? ' data-eager' : ''}`;
  const own = nameFromPath(p.image);   // one of our photos, or an outside picture (e.g. YouTube)
  const load = large ? 'fetchpriority="high"' : 'loading="lazy"';
  const inner = !p.image ? illustration(p.shape)
    : own ? `<img ${imgAttrs(own, large ? '(max-width:900px) 92vw, 640px' : '(max-width:760px) 92vw, 560px')} alt="${p.title} cover" ${load} decoding="async">`
    : `<img src="${p.image}" alt="${p.title} cover" ${load}>`;
  const link = href ? ` href="${href}" aria-label="Open ${p.title}"` : '';
  return `<${tag} class="frame ${className}${p.fit === 'contain' ? ' fit-contain' : ''}"${link} style="${vars}">` +
    `<span class="frame-screen"${photo}>${inner}</span></${tag}>`;
}
