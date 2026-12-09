/**
 * Single source of truth for every piece of public content.
 * Edit this file to update the portfolio. Nothing here may be invented:
 * every entry comes from the CV, the certificates, or the owner's own statements.
 */

export const person = {
  name: 'Md Borhan Uddin',
  initials: 'MBU',
  role: 'Computer Engineering Student | AI & Software Developer',
  tagline: 'I build with technology today and explore intelligent solutions for tomorrow.',
  location: 'Busan, South Korea',
  university: 'Tongmyong University',
  degree: 'Bachelor of Computer Engineering',
  graduation: 'Expected 2027',
  email: 'mdborhanuddin829@gmail.com',
  linkedin: 'https://www.linkedin.com/in/md-borhan-uddin-074aab1b5/',
  github: 'https://github.com/mdborhanuddin829-code',
  githubUser: 'mdborhanuddin829-code',
  cv: '/Md_Borhan_Uddin_CV_public.pdf',
  heroIntro:
    'I build Flutter apps, computer vision models and data pipelines, and I am exploring how AI can serve smart agriculture.',
} as const;

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'journey', label: 'Journey' },
  { id: 'lab', label: 'Lab', lab: true },
  { id: 'contact', label: 'Contact' },
] as const;

export const about = {
  paragraphs: [
    'I study Computer Engineering at Tongmyong University in Busan, South Korea, and I am due to graduate in 2027. Coursework in Mobile Programming, Deep Learning, Big Data Analysis and Database Systems gave me the foundations. The projects are where I learn the most.',
    'So far I have built a cross-platform Flutter app on Firebase, trained a convolutional neural network to classify produce freshness, and cleaned and explored raw datasets with Pandas and Matplotlib. I am also part of the team building Korea Unlocked, where I work on the frontend.',
    'Alongside my studies I have worked in multicultural, remote team settings, coordinating digital content and, as a FAMIGO ambassador, writing articles and supporting community members. It taught me to communicate clearly and to adapt quickly.',
    'I am looking for software engineering and AI internship opportunities. Further ahead, I want to apply AI and software engineering to agriculture.',
  ],
  facts: [
    { label: 'Studying', value: 'Computer Engineering' },
    { label: 'University', value: 'Tongmyong University' },
    { label: 'Based in', value: 'Busan, South Korea' },
    { label: 'Graduation', value: 'Expected 2027' },
  ],
  languages: [
    { name: 'Bengali', level: 'Native' },
    { name: 'English', level: 'Professional' },
    { name: 'Korean', level: 'Intermediate' },
  ],
  strengths: ['Analytical problem solving', 'Multicultural teamwork', 'Proactive communication', 'Rapid technology adaptation'],
} as const;

export type SkillCategoryId = 'prog' | 'ai' | 'mobile' | 'data' | 'tools';

export interface Skill {
  id: string;
  name: string;
  glyph: string;
  cat: SkillCategoryId;
}

export const skillCategories: { id: SkillCategoryId; label: string; blurb: string }[] = [
  { id: 'prog', label: 'Programming', blurb: 'Languages I write code in.' },
  { id: 'ai', label: 'AI & Machine Learning', blurb: 'Deep learning and computer vision.' },
  { id: 'mobile', label: 'Mobile Development', blurb: 'Cross-platform apps with a cloud backend.' },
  { id: 'data', label: 'Data Analytics', blurb: 'Cleaning, exploring and visualising data.' },
  { id: 'tools', label: 'Development Tools', blurb: 'The tools I work with every day.' },
];

export const skills: Skill[] = [
  { id: 'python', name: 'Python', glyph: 'Py', cat: 'prog' },
  { id: 'dart', name: 'Dart', glyph: 'Dt', cat: 'prog' },
  { id: 'cpp', name: 'C++', glyph: 'C+', cat: 'prog' },
  { id: 'sql', name: 'SQL', glyph: 'SQL', cat: 'prog' },
  { id: 'dl', name: 'Deep Learning', glyph: 'DL', cat: 'ai' },
  { id: 'cnn', name: 'CNN', glyph: 'CNN', cat: 'ai' },
  { id: 'tf', name: 'TensorFlow', glyph: 'TF', cat: 'ai' },
  { id: 'keras', name: 'Keras', glyph: 'Ks', cat: 'ai' },
  { id: 'opencv', name: 'OpenCV', glyph: 'CV', cat: 'ai' },
  { id: 'flutter', name: 'Flutter', glyph: 'Fl', cat: 'mobile' },
  { id: 'fbauth', name: 'Firebase Authentication', glyph: 'Au', cat: 'mobile' },
  { id: 'firestore', name: 'Cloud Firestore', glyph: 'Fs', cat: 'mobile' },
  { id: 'fbhost', name: 'Firebase Hosting', glyph: 'Fh', cat: 'mobile' },
  { id: 'pandas', name: 'Pandas', glyph: 'Pd', cat: 'data' },
  { id: 'numpy', name: 'NumPy', glyph: 'Np', cat: 'data' },
  { id: 'mpl', name: 'Matplotlib', glyph: 'Mp', cat: 'data' },
  { id: 'git', name: 'Git', glyph: 'Git', cat: 'tools' },
  { id: 'github', name: 'GitHub', glyph: 'GH', cat: 'tools' },
  { id: 'vscode', name: 'VS Code', glyph: 'VS', cat: 'tools' },
  { id: 'android', name: 'Android Studio', glyph: 'AS', cat: 'tools' },
];

/** Which skills were used together in which project (taken from the CV). */
export const skillLinks: { project: string; skills: string[] }[] = [
  { project: 'EcoBin Tracker', skills: ['flutter', 'dart', 'firestore', 'fbauth'] },
  { project: 'Fresh & Rotten Food Detection', skills: ['python', 'tf', 'keras', 'cnn', 'opencv'] },
  { project: 'Big Data Analysis Pipeline', skills: ['python', 'pandas', 'numpy', 'mpl'] },
];

export type ProjectStatusTone = 'built' | 'progress';

export interface Project {
  slug: string;
  title: string;
  kind: string;
  filter: 'web' | 'mobile' | 'ai' | 'data';
  status: string;
  statusTone: ProjectStatusTone;
  summary: string;
  problem?: { label: string; text: string };
  objectives?: string[];
  contribution: string;
  built?: string[];
  implemented?: string[];
  planned?: string[];
  tech: string[];
  techLabel?: string;
  repo?: { label: string; url: string };
  demo?: { label: string; url: string };
  note?: string;
}

export const projects: Project[] = [
  {
    slug: 'korea-unlocked',
    title: 'Korea Unlocked',
    kind: 'International Student Support & Reporting Platform',
    filter: 'web',
    status: 'Live Website · Team Capstone Project',
    statusTone: 'progress',
    summary:
      'A privacy-focused platform designed to help international students in South Korea report workplace and daily-life problems, securely submit evidence, track their cases, and share experiences.',
    contribution: 'Originator of the Idea & Designer, Team Capstone Project. I did not build the entire platform.',
    implemented: [
      'Anonymous reporting across 12 categories',
      'Secure evidence uploads with file validation and private storage (up to 4 image or audio files, 10 MB each)',
      'Case codes and report tracking, including withdrawing a shared story',
      'Email and Google authentication, with a "My reports" view',
      'Moderator review and role-based administration, with a second factor for admin functions',
      'Privacy checks before publishing public stories (phone numbers, names, emails, ID numbers and business details are removed)',
      'Community stories after moderator approval, with confirmations and moderated comments',
      'AI-powered support assistant connected to public stories (Anthropic, rate-limited)',
      'English and Korean interface, with a quick-exit button',
      'Supabase database with Row Level Security on 14 tables, and 10 Edge Functions',
    ],
    planned: [
      'Production hosting configuration: production Turnstile keys, production secrets, production mode and the production origin',
      'Live security tests (spoof-resistance and browser CORS) are not yet complete',
      'Verified listings of support organisations',
      'Legal review of the privacy notice',
      'Android app: a build workflow exists, but it has not been verified as run',
    ],
    tech: ['JavaScript', 'Vite', 'Supabase', 'Row Level Security', 'Edge Functions', 'Cloudflare Turnstile', 'Anthropic API'],
    techLabel: 'Project stack (team)',
    demo: { label: 'Visit Live Website', url: 'https://www.koreaunlocked.site/' },
    note: 'Feature status is based on the source code. Production behaviour is not verified. The public website is live.',
  },
  {
    slug: 'cert-registry',
    title: 'Certificate Verification System',
    kind: 'Blockchain-based Certificate Verification Platform',
    filter: 'web',
    status: 'Live Website · Built for Ethereum Sepolia testnet',
    statusTone: 'progress',
    summary:
      'A blockchain-based platform that verifies the authenticity and integrity of digital certificates by comparing their SHA-256 fingerprints with registered blockchain records. It shows whether a certificate is registered, not registered (which may mean it was altered), or revoked.',
    problem: {
      label: 'The problem',
      text: 'Checking a certificate usually means contacting the issuing institution, and it is hard to tell whether a file has been changed.',
    },
    implemented: [
      'SHA-256 certificate fingerprint, computed in the browser from the exact file bytes (the file is not uploaded)',
      'Blockchain-based registration records for certificate fingerprints, with the issuer address and timestamps',
      'Authenticity and integrity check by comparing a file fingerprint with registered records',
      'Revocation status verification, by the original issuer',
      'Browser wallet connection, and an issuer and admin workflow for approving and removing issuers',
    ],
    contribution: 'My role is to be confirmed.',
    tech: ['Solidity', 'Hardhat', 'Next.js', 'TypeScript', 'viem'],
    techLabel: 'Project stack',
    repo: { label: 'View Source Code', url: 'https://github.com/koreaunlocked282-blip/cert-registry' },
    demo: { label: 'Visit Live Website', url: 'https://cert-registry-nine.vercel.app/' },
    note: 'The repository is owned by koreaunlocked282-blip. The contract test suite has 306 tests, which pass with npm test. Coverage currently fails 65 of them, so no coverage figure is claimed. Confirming the Sepolia contract on-chain is still pending.',
  },
  {
    slug: 'ecobin-tracker',
    title: 'EcoBin Tracker',
    kind: 'Mobile app',
    filter: 'mobile',
    status: 'Developed Flutter app · source and deployment pending verification',
    statusTone: 'progress',
    summary: 'A Flutter mobile app inspired by my real-life observations of waste-management problems.',
    problem: { label: 'The goal', text: 'Make waste management and auditing processes simpler to run.' },
    contribution: 'I developed the Flutter mobile application.',
    built: ['Cross-platform mobile app built with Flutter', 'Secure user authentication', 'Real-time database updates with Cloud Firestore'],
    tech: ['Flutter', 'Dart', 'Firebase Authentication', 'Cloud Firestore', 'Firebase Hosting'],
    note: 'Source code and deployment are pending verification. The project folder or ZIP file has not been provided yet.',
  },
  {
    slug: 'fresh-rotten-detection',
    title: 'Fresh & Rotten Food Detection',
    kind: 'Computer vision',
    filter: 'ai',
    status: 'Built',
    statusTone: 'built',
    summary: 'A convolutional neural network that classifies the freshness of produce from images.',
    problem: { label: 'The goal', text: 'Classify produce as fresh or rotten automatically from photographs.' },
    contribution: 'I built and trained the model and prepared the image datasets.',
    built: [
      'Built and trained a CNN to classify produce freshness',
      'Preprocessed custom multi-class image datasets with OpenCV to improve real-world evaluation metrics',
    ],
    tech: ['Python', 'TensorFlow', 'Keras', 'CNN', 'OpenCV'],
    note: 'A repository link and results will be added when they are published.',
  },
  {
    slug: 'big-data-pipeline',
    title: 'Big Data Analysis Pipeline',
    kind: 'Data analytics',
    filter: 'data',
    status: 'Built',
    statusTone: 'built',
    summary: 'A data analysis workflow that turns raw datasets into clear visual insight.',
    problem: { label: 'The goal', text: 'Turn raw, messy datasets into insight you can see.' },
    contribution: 'I carried out the data cleaning, manipulation and exploratory analysis.',
    built: ['Data cleaning and manipulation', 'Exploratory data analysis', 'Visualisations that surface key insights from raw data'],
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
    note: 'A repository link and screenshots will be added when they are published.',
  },
];

export const projectFilters = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'ai', label: 'AI' },
  { id: 'data', label: 'Data' },
] as const;

export interface JourneyEntry {
  id: string;
  kind: 'education' | 'experience' | 'program';
  when: string;
  title: string;
  org: string;
  meta?: string;
  points: string[];
  footnote?: string;
}

/** Newest first. The two FAMIGO entries are deliberately separate. */
export const journey: JourneyEntry[] = [
  {
    id: 'tongmyong',
    kind: 'education',
    when: 'Expected 2027',
    title: 'Bachelor of Computer Engineering',
    org: 'Tongmyong University',
    meta: 'Busan, South Korea',
    points: ['Relevant coursework: Mobile Programming, Deep Learning, Big Data Analysis, Database Systems.'],
  },
  {
    id: 'famigo-ambassador',
    kind: 'program',
    when: 'Jun 2024 – Nov 2025',
    title: 'FAMIGO Amigo Event Ambassador',
    org: 'FAMIGO · certificate issued by OWLERS CO., LTD.',
    meta: 'Ambassador program',
    points: [
      "Published articles for FAMIGO's social media channels and website.",
      "Planned and produced visual content for FAMIGO's social media channels.",
      'Assisted with community member support, consultations and inquiry management.',
    ],
    footnote:
      'Certificate No. OWL-CERT-2026-001, issued 10 July 2026. It confirms participation in an ambassador program, and does not establish employment, an internship, salary or visa sponsorship.',
  },
  {
    id: 'famigo-marketing',
    kind: 'experience',
    when: 'Apr 2024 – Jun 2025',
    title: 'Marketing Specialist',
    org: 'FAMIGO',
    meta: 'Part-time · Remote',
    points: ['Coordinated digital content distribution across multicultural, remote global team environments.'],
  },
  {
    id: 'restaurant',
    kind: 'experience',
    when: 'Part-time',
    title: 'Restaurant Staff',
    org: 'Seafood Restaurant',
    meta: 'Busan, South Korea',
    points: ['Developed communication and task-prioritisation skills under high-volume operational conditions.'],
  },
];

export interface Certificate {
  id: string;
  title: string;
  issuer?: string;
  note: string;
  image?: boolean;
}

export const certificates: Certificate[] = [
  {
    id: 'ai-insight-camp',
    title: 'AI Insight Camp',
    issuer: 'AI Nation (AINATION, Inc.)',
    note: 'Certificate of Achievement',
    image: true,
  },
  { id: 'python', title: 'Python Programming', note: 'Listed on CV' },
  { id: 'ai', title: 'Artificial Intelligence', note: 'Listed on CV' },
  { id: 'bigdata', title: 'Big Data Analysis', note: 'Listed on CV' },
  { id: 'flutter', title: 'Flutter Mobile Development', note: 'Listed on CV' },
];

/* ------------------------------ Future Vision & Innovation Lab ------------------------------ */

export const lab = {
  title: 'Future Vision & Innovation Lab',
  subtitle: 'Exploring the intersection of Artificial Intelligence, Data, and Smart Agriculture.',
  badge: 'Research interests · not completed work',
  areas: [
    'Digital Agriculture',
    'Smart Farming',
    'Precision Agriculture',
    'AI-powered Smart Greenhouses',
    'Agricultural Automation',
    'Computer Vision for Plant Disease Detection',
    'Crop Health Monitoring',
    'IoT-based Agricultural Monitoring',
    'Environmental Sensor Integration',
    'AI-based Crop Yield Prediction',
    'Automated Irrigation',
    'Data-driven Agricultural Decision Support',
  ],
  concepts: [
    {
      id: 'greenhouse',
      num: '01',
      status: 'Exploring',
      title: 'AI Smart Greenhouse',
      body: 'How AI, IoT sensors and automation could monitor temperature, humidity, soil moisture, light and overall greenhouse conditions.',
      tech: ['Python', 'Machine Learning', 'IoT', 'Sensors', 'Data Visualization'],
    },
    {
      id: 'disease',
      num: '02',
      status: 'Planned',
      title: 'Intelligent Plant Disease Detection',
      body: 'Using computer vision and deep learning to identify plant diseases from leaf images. It builds on my CNN and OpenCV work.',
      tech: ['Python', 'TensorFlow', 'CNN', 'OpenCV', 'Image Processing'],
    },
    {
      id: 'precision',
      num: '03',
      status: 'Research Interest',
      title: 'Precision Agriculture Monitoring',
      body: 'How agricultural data, sensors and analytics could support farming decisions and track crop conditions.',
      tech: ['IoT', 'Python', 'Data Analytics', 'Machine Learning', 'Dashboard Development'],
    },
    {
      id: 'irrigation',
      num: '04',
      status: 'Exploring',
      title: 'Smart Irrigation System',
      body: 'Intelligent irrigation using soil moisture sensors, weather information and automated control.',
      tech: ['Sensors', 'Microcontrollers', 'Python or C++', 'IoT', 'Automated Control'],
    },
  ],
  roadmap: [
    {
      id: 1,
      status: 'Underway',
      title: 'AI & Software Engineering Foundation',
      body: 'Strengthening core engineering through my studies and projects: Python, C++, SQL, Flutter, Firebase and Git.',
      tech: ['Python', 'C++', 'SQL', 'Flutter', 'Git'],
    },
    {
      id: 2,
      status: 'Underway',
      title: 'Machine Learning & Computer Vision',
      body: 'Building on Deep Learning coursework and the Fresh & Rotten Food Detection project, with deeper CNN and image-processing work.',
      tech: ['TensorFlow', 'Keras', 'CNN', 'OpenCV'],
    },
    {
      id: 3,
      status: 'Exploring',
      title: 'IoT & Smart Agriculture Technologies',
      body: 'Learning how sensors, microcontrollers and data flows work together in a greenhouse or a field. Not yet started as a project.',
      tech: ['IoT', 'Sensors', 'Microcontrollers', 'Python'],
    },
    {
      id: 4,
      status: 'Planned',
      title: 'AI-powered Agricultural Projects',
      body: 'Prototype one of the concepts above, for example plant disease detection from leaf images, using public datasets.',
      tech: ['TensorFlow', 'OpenCV', 'Data Analytics', 'Dashboards'],
    },
    {
      id: 5,
      status: 'Planned',
      title: 'Research, Graduate Studies & Industry Applications',
      body: 'Pursue graduate studies, research collaborations and international industry opportunities in agricultural technology.',
      tech: ['Research', 'Graduate study', 'Collaboration'],
    },
  ],
  vision:
    'I am interested in exploring the intersection of Artificial Intelligence, Software Engineering, and Digital Agriculture. Starting from Flutter apps, computer vision and data analysis, my long-term vision is to develop intelligent technology solutions that improve agricultural productivity, resource efficiency, and sustainable farming.',
  openTo: [
    'Smart agriculture research',
    'Graduate studies',
    'AI and agricultural technology projects',
    'Research collaborations',
    'Smart greenhouse technology',
    'Agricultural automation',
    'International industry opportunities',
  ],
} as const;
