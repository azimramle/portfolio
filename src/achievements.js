// ==========================================================
// Achievements story page (/achievements).
// Fill in the [ ... ] blanks whenever you're ready. Photos for each story go in
// public/images named after its `gallery`, e.g. hackathon.jpeg, hackathon-2.jpg, deans-list.jpg ...
// ==========================================================

export const achievements = [
  {
    id: 'hackathon',
    label: 'Event leadership · 2026',
    title: ['Hackathon', 'Director'],
    gallery: 'hackathon',
    fit: 'contain',
    badge: '★ Director',
    story: [
      'I was the Director of Hackathon: Battle of Coders, part of D’FTMK Technity 2026 at UTeM’s Faculty of Information and Communication Technology, and received a Certificate of Appreciation for it.',
      'As Director, I led the organising committee and oversaw the planning of the competition, from preparing the event beforehand to making sure everything ran smoothly on the day.',
      'The hackathon brought students together to solve problems and build ideas under time pressure, and seeing the teams present their work at the end was the most rewarding part for me.',
      'Leading the event taught me how to coordinate a team, communicate clearly with everyone involved, and stay calm when plans change at the last minute.'
    ],
    details: [['Event', 'D’FTMK Technity 2026'], ['Organiser', 'Faculty of ICT, UTeM'], ['Role', 'Director'], ['Recognition', 'Certificate of Appreciation']],
    tags: ['Leadership', 'Event planning', 'Teamwork']
  },
  {
    id: 'deans-list',
    label: 'Academic award · UTeM',
    title: ['Dean’s', 'List'],
    gallery: 'deans-list',
    story: [
      'I have been on the Dean’s List every semester since my first semester at UTeM.',
      'Staying on the Dean’s List has taught me to be consistent by managing my time well, keeping up with coursework every week and not leaving things to the last minute.'
    ],
    details: [['Awarded by', 'UTeM'], ['Since', 'Semester 1'], ['Programme', 'BITS (Software Development)']],
    tags: ['Academic excellence', 'Consistency']
  },
  {
    id: 'se-club',
    label: 'Leadership · 2025',
    title: ['Board member', 'SE Club'],
    gallery: 'se-club',
    story: [
      'In 2025 I served on the board of the Software Engineering Club at UTeM.',
      'As a board member, I helped plan and run the club’s activities for students interested in software engineering, and worked with the rest of the board to keep things organised.'
    ],
    details: [['Club', 'Software Engineering Club'], ['Year', '2025'], ['Position', 'Board member']],
    tags: ['Leadership', 'Community']
  },
  {
    id: 'school',
    label: 'School · SMS Muzaffar Shah',
    title: ['Prefect &', 'Rugby player'],
    gallery: 'school-leadership',
    story: [
      'At Sekolah Menengah Sains Muzaffar Shah, Melaka, I was a school prefect and played rugby.',
      'Being a prefect taught me responsibility and how to set a good example for others, while rugby taught me discipline, resilience and how much a team depends on every player doing their part.'
    ],
    details: [['School', 'SMS Muzaffar Shah, Melaka'], ['Roles', 'Prefect · Rugby player'], ['Until', 'SPM 2022']],
    tags: ['Responsibility', 'Teamwork', 'Sport']
  }
];
