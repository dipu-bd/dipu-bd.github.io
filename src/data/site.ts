/**
 * Site-wide profile data. Edit this file to change the hero, contact links,
 * headline numbers, skills, recognition and open-source organisations.
 * Projects, experience and open-source repos live in src/content/.
 */

export const profile = {
  name: 'Sudipto Chandra',
  legalName: 'Sudipta Chandra Das Dipu',
  title: 'Senior Software Engineer',
  location: 'Dubai, UAE',
  availability: 'Available for full-time roles and contract work',
  relocation: 'Open to remote or relocation',
  headline: 'Senior Software Engineer building reliable products at scale.',
  /** Part of the headline shown with the animated gradient */
  headlineHighlight: 'Senior Software Engineer',
  intro:
    'Nine years shipping web platforms, real-time video and identity systems for SaaS, public-sector and banking clients. Based in Dubai, open to full-time roles and contract work.',
  email: 'dipu.sudipta@gmail.com',
  /** Set to '' to hide every "Book a call" button */
  bookingUrl: 'https://calendly.com/sudipto-chandra/15min',
  resume: '/Sudipto-Chandra-Resume.pdf',
  /** Put a square photo at public/photo.jpg and set this to '/photo.jpg' */
  photo: '/photo.jpg',
  links: {
    github: 'https://github.com/dipu-bd',
    linkedin: 'https://www.linkedin.com/in/sudiptochandra',
  },
  languages: ['English', 'Bengali'],
};

export const mailto = (subject: string) =>
  `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`;

/** Companies and organisations shown in the "Shipped at" strip */
export const shippedAt = [
  'group.one',
  'Smarter AI',
  'TigerIT',
  'AlgoMatrix',
];

/**
 * Career filters and graph colours. Each work entry's `branch` must match an id here.
 * Colours are CSS tokens (src/styles/global.css) so each theme can tune them.
 * `kind: 'oss'` entries come from the open-source orgs below.
 */
export const branches = [
  { id: 'group.one', label: 'group.one', color: 'var(--br-groupone)' },
  { id: 'smarter-ai', label: 'Smarter AI', color: 'var(--br-smarter)' },
  { id: 'tigerit', label: 'TigerIT', color: 'var(--br-tigerit)' },
  { id: 'contract', label: 'Contract', color: 'var(--br-contract)' },
  { id: 'algomatrix', label: 'AlgoMatrix', color: 'var(--br-algomatrix)' },
  { id: 'oss', label: 'Open source', color: 'var(--br-oss)' },
  { id: 'research', label: 'Research', color: 'var(--br-research)' },
];

export const orgs = [
  {
    id: 'lncrawl',
    name: 'lncrawl',
    url: 'https://github.com/lncrawl',
    linkLabel: 'github.com/lncrawl',
    blurb: 'Lightnovel Crawler and its supporting tools. Started in 2017, now a community of 480+ contributors.',
  },
  {
    id: 'bitanon',
    name: 'bitanon.dev',
    url: 'https://pub.dev/publishers/bitanon.dev/packages',
    linkLabel: 'pub.dev/publishers/bitanon.dev',
    blurb: 'Pure-Dart cryptography and encoding libraries. Verified pub.dev publisher, every package at 160/160 pub points.',
  },
  {
    id: 'personal',
    name: 'Personal',
    url: 'https://github.com/dipu-bd',
    linkLabel: 'github.com/dipu-bd',
    blurb: 'Earlier projects on my own GitHub.',
  },
];

/**
 * Products shown in the bitanon.dev section, top of the stack first.
 * Downloads and stars are refreshed live from pub.dev and GitHub; the numbers here are fallbacks.
 */
export const bitanonSite = {
  url: 'https://bitanon.dev/',
  tagline: 'Software that’s correct, fast, and built to last.',
  intro:
    'My open-source studio. Focused Dart libraries, checked against the specs, benchmarked in the open, and maintained for the long run.',
  benchmarksUrl: 'https://bitanon.dev/benchmarks/',
  /** Optional one-off support for the open-source work */
  sponsorUrl: 'https://paypal.me/bitan0n',
};

export const products = [
  {
    name: 'cipherlib',
    pkg: 'cipherlib',
    repo: 'bitanon/cipherlib',
    url: 'https://bitanon.dev/cipherlib/',
    description: 'Symmetric ciphers, AEAD and post-quantum ML-KEM, implemented in pure Dart.',
    topics: ['Encryption', 'Post-quantum'],
    builtOn: 'hashlib',
    speedup: '5.9×',
    benchmarks: 48,
    downloads: 4700,
    stars: 12,
  },
  {
    name: 'hashlib',
    pkg: 'hashlib',
    repo: 'bitanon/hashlib',
    url: 'https://bitanon.dev/hashlib/',
    description: 'Secure hashes, MACs, password KDFs, OTPs and secure random, in pure Dart.',
    topics: ['Cryptography', 'Passwords'],
    builtOn: 'convertlib',
    speedup: '2.9×',
    benchmarks: 21,
    downloads: 66100,
    stars: 35,
  },
  {
    name: 'convertlib',
    pkg: 'convertlib',
    repo: 'bitanon/convertlib',
    url: 'https://bitanon.dev/convertlib/',
    description: 'Fast, error-resilient, zero-dependency codecs for Dart.',
    topics: ['Encoding'],
    builtOn: '',
    speedup: '2.0×',
    benchmarks: 18,
    downloads: 46900,
    stars: 3,
  },
];

export const skills = [
  { group: 'Frontend', items: ['React', 'Next.js', 'Vue', 'TypeScript', 'Material UI', 'Web performance', 'Core Web Vitals'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'Nest.js', 'FastAPI', 'Spring Boot'] },
  { group: 'Architecture', items: ['Scalable UI systems', 'Microservices', 'Event-driven systems', 'WebRTC / P2P streaming'] },
  { group: 'Cloud & DevOps', items: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Jenkins', 'GitLab CI'] },
  { group: 'Data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'] },
  { group: 'Mobile', items: ['Flutter', 'Dart'] },
  { group: 'Languages & AI tooling', items: ['TypeScript', 'Python', 'Dart', 'Java', 'C++', 'Claude Code', 'MCP'] },
];

export const recognition = {
  contests: [
    { place: '12th', event: 'ACM-ICPC Asia Regional, Dhaka Site 2015' },
    { place: '2nd runner-up', event: 'IUT IUPC 2015' },
    { place: '11th', event: 'SUB IUPC 2016' },
    { place: '12th', event: 'RUET NCPC 2015' },
  ],
  /** Team history from contest registration emails; no onsite count claimed */
  icpcSeasons: 'Represented SUST at the ICPC Dhaka Regional, 2013–2016',
  problemsSolved: '2,000+',
  publication: {
    title: 'An Automated System to Detect and Recognize Vehicle License Plates of Bangladesh',
    venue: 'IEEE ICCIT 2017',
    url: 'https://doi.org/10.1109/ICCITECHN.2017.8281781',
  },
  education: {
    degree: 'B.Sc. Computer Science & Engineering',
    school: 'Shahjalal University of Science and Technology (SUST)',
    period: '2013 – 2017',
    grade: 'CGPA 3.67 / 4.00',
  },
};
