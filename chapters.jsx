// chapters.jsx — Career timeline data
// Each chapter represents a stop in Fauzan's journey.

const CHAPTERS = [
  {
    id: 'pilot-school',
    year: '2012 — 2015',
    title: 'STPI Curug',
    role: 'Fixed-Wing Pilot Cadet',
    era: 'pilot',
    timeOfDay: 'morning',
    location: 'Curug, Indonesia',
    summary:
      'Right after high school, I traded textbooks for a Piper. Three years of formation flying in a semi-military environment, instrument navigation, night flight, and cross-countries — earning my CPL/IR with around 200 hours on single-engine.',
    achievements: [
      'Commercial Pilot License with Instrument Rating (CPL/IR)',
      '~200 flight hours, single-engine fixed-wing',
      'Trained in cross-country navigation, instrument approaches, and emergency procedures',
    ],
    skills: ['CPL / IR', 'SE Plane', 'Piper Warrior 3', 'Piper Dakota', 'IFR / VFR', 'Aviation English (ICAO 4)', '815 TOEIC', 'Jungle and Sea Survival'],
    backdrop: 'runway',
  },
  {
    id: 'gunadarma-1',
    year: '2016 — early 2018',
    title: 'Universitas Gunadarma',
    role: 'Informatics Engineering Student',
    era: 'student',
    timeOfDay: 'noon',
    location: 'Depok, Indonesia',
    summary:
      'The pilot job market was frozen. Rather than wait, I enrolled in Informatics Engineering — four semesters of algorithms, databases, and my first taste of writing real code.',
    achievements: [
      '4 semesters completed before pivoting back to aviation',
      'Foundation in algorithms, OOP, and database design',
      'First exposure to web development — what would later become my career',
    ],
    skills: ['C / C++', 'Java', 'SQL', 'HTML / CSS basics'],
    backdrop: 'campus',
  },
  {
    id: 'b737',
    year: '2018',
    title: 'B737 NG Type Rating',
    role: 'Type-Rated First Officer (Sim)',
    era: 'pilot',
    timeOfDay: 'highaltitude',
    location: 'Curug, Indonesia',
    summary:
      'STPI called: a fully-funded Boeing 737 NG type rating and surprisingly with an airline MoU attached. I left university and stepped into the heaviest simulator I had ever flown. Passed the final Indonesia DGCA check at the end of the year — but the MoU dissolved before it became a job.',
    achievements: [
      'Boeing 737 NG type rating (simulator) — passed final check Dec 2018',
      'Government-sponsored program, normally a six-figure investment',
      'Learned to handle high-speed jet ops, automation, and airline SOPs',
    ],
    skills: ['Boeing 737 NG', 'Airline SOPs', 'Multi-Crew Coordination', 'FFS', '~89 hours'],
    backdrop: 'cockpit',
  },
  {
    id: 'hacktiv8',
    year: '2019 — 2020',
    title: 'Hacktiv8 Indonesia',
    role: 'JavaScript Bootcamp — Honor Graduate',
    era: 'transition',
    timeOfDay: 'goldenhour',
    location: 'Jakarta, Indonesia',
    summary:
      'Two "unknown" runways at aviation. I closed the cockpit door, for a while, and committed — full-time, 12 hours a day — to a JavaScript bootcamp. The discipline from flight school will never leave me.',
    achievements: [
      'Graduated with the Honor Badge — top of cohort',
      'Built full-stack projects in React, Node.js, and PostgreSQL',
      'Re-learned how to learn — fast, deliberate, in public',
    ],
    skills: ['JavaScript', 'React', 'Node.js', 'Express', 'PostgreSQL', 'Git'],
    backdrop: 'cafe',
  },
  {
    id: 'sicepat-ic',
    year: '2020 — 2023',
    title: 'SiCepat Ekspres',
    role: 'Frontend → Senior Frontend Engineer',
    era: 'engineer',
    timeOfDay: 'cleanblue',
    location: 'Jakarta, Indonesia',
    summary:
      'First engineering job, landed mid-pandemic. Shipped internal tools used by thousands of operations staff, then grew into a Senior role — owning architecture decisions, mentoring juniors, and leaning hard into design-system work.',
    achievements: [
      'Promoted from Frontend → Senior Frontend Engineer',
      'Built and maintained internal logistics dashboards used company-wide',
      'Authored the team\u2019s React component library',
    ],
    skills: ['React', 'TypeScript', 'Next.js', 'Design Systems', 'Code Review', 'Mentoring'],
    backdrop: 'truck',
  },
  {
    id: 'sicepat-lead',
    year: '2023 — Present',
    title: 'SiCepat Ekspres',
    role: 'Supervisor → Section Head, IT EPO',
    era: 'lead',
    timeOfDay: 'sunrise',
    location: 'Jakarta, Indonesia',
    summary:
      'Stepped into leadership of the IT Engineering Pool Office. Less code, more architecture, hiring, roadmapping, and protecting my team\u2019s focus. The 6 AM checklist habit from flight school reappeared — this time in standups.',
    achievements: [
      'Promoted Supervisor → IT EPO Section Head',
      'Lead a multi-squad frontend org across logistics products',
      'Set engineering standards, hiring loop, and quarterly roadmaps',
    ],
    skills: ['Engineering Leadership', 'Hiring', 'Roadmapping', 'System Design', 'Stakeholder Mgmt'],
    backdrop: 'orgnet',
  },
  {
    id: 'ut',
    year: '2021 — 2025',
    title: 'Universitas Terbuka',
    role: 'B.A. Communication Science — GPA 3.51',
    era: 'lead',
    timeOfDay: 'goldenhour',
    location: 'Indonesia (distance learning)',
    summary:
      'In parallel with the day job, I went back for the degree I never finished — this time in Communication Science. Four years of evenings and weekends, graduating in 2025 with a 3.51 GPA. Engineering taught me how systems work; communication taught me how people do.',
    achievements: [
      'B.A. Ilmu Komunikasi, Universitas Terbuka — 2025',
      'GPA 3.51 / 4.00',
      'Studied alongside full-time engineering leadership role',
    ],
    skills: ['Organizational Comm.', 'Public Speaking', 'Media Theory', 'Research Methods'],
    backdrop: 'graduation',
  },
];

window.CHAPTERS = CHAPTERS;
