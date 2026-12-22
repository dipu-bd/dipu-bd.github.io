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
  headline: 'Senior Software Engineer',
  /** Part of the headline shown with the animated gradient */
  headlineHighlight: 'Senior Software Engineer',
  intro:
    'Nine years shipping web platforms, real-time video and identity systems for SaaS, public-sector and banking clients. Based in Dubai, open to full-time roles and contract work.',
  email: 'dipu.sudipta@gmail.com',
  /** Set to '' to hide every "Book a call" button */
  bookingUrl: 'https://calendly.com/sudipto-chandra/15min',
  resume: '/Sudipto-Chandra-Resume.pdf',
  /** Public URL of the portrait. The home page renders an optimized copy from src/assets/photo.jpg */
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
export const branches: { id: string; label: string; color: string; url?: string }[] = [
  { id: 'group.one', label: 'group.one', color: 'var(--br-groupone)', url: 'https://www.one.com' },
  { id: 'smarter-ai', label: 'Smarter AI', color: 'var(--br-smarter)', url: 'https://smarterai.camera/' },
  { id: 'tigerit', label: 'TigerIT', color: 'var(--br-tigerit)', url: 'https://www.tigerit.com/' },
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
    blurb: 'Pure-Dart cryptography, encoding and benchmarking libraries, plus apps built on them. Verified pub.dev publisher, every package at 160/160 pub points.',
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
 * Downloads, stars and benchmarks are refreshed live from pub.dev, GitHub and bitanon.dev; the numbers here are fallbacks.
 */
export const bitanonSite = {
  url: 'https://bitanon.dev/',
  tagline: 'What I build after hours.',
  intro:
    'bitanon.dev is my open-source studio: an authenticator app, and the pure-Dart crypto libraries underneath it, checked against the specs and benchmarked in the open.',
  benchmarksUrl: 'https://bitanon.dev/benchmarks/',
  /** Optional one-off support for the open-source work */
  sponsorUrl: 'https://paypal.me/bitan0n',
  /** GitHub Sponsors profile; set to '' to hide it */
  githubSponsorsUrl: 'https://github.com/sponsors/dipu-bd',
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
    speedup: '9.1×',
    benchmarks: 98,
    downloads: 6290,
    stars: 11,
  },
  {
    name: 'hashlib',
    pkg: 'hashlib',
    repo: 'bitanon/hashlib',
    url: 'https://bitanon.dev/hashlib/',
    description: 'Secure hashes, MACs, password KDFs, OTPs and secure random, in pure Dart.',
    topics: ['Cryptography', 'Passwords'],
    builtOn: 'convertlib',
    speedup: '2.2×',
    benchmarks: 57,
    downloads: 78800,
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
    speedup: '4.2×',
    benchmarks: 34,
    downloads: 56800,
    stars: 3,
  },
];

/** Tools and apps around the libraries, shown under the products. `pkg` adds live pub.dev downloads. */
export const bitanonApps: { name: string; url: string; description: string; pkg?: string; downloads?: number }[] = [
  { name: 'microbench', url: 'https://bitanon.dev/microbench/', pkg: 'microbench', downloads: 4000, description: 'Zero-dependency microbenchmark harness for Dart. Runs the published benchmarks of the libraries above.' },
  { name: 'Toolbox', url: 'https://bitanon.dev/toolbox/', description: 'Hash, encode, encrypt and generate in your browser. Also a CLI and an MCP server.' },
];

/** Featured app, shown above the library stack in the bitanon.dev section */
export const featuredApp = {
  name: 'Authenticator',
  kicker: 'App · v1.1.0',
  icon: '/authenticator.png',
  url: 'https://bitanon.dev/authenticator/',
  downloadUrl: 'https://github.com/bitanon/authenticator/releases/latest',
  repo: 'bitanon/authenticator',
  tagline: 'Two-step sign-in codes, sealed on your device.',
  description: 'Your accounts stay in encrypted vaults on your device, and the app sends them nowhere. Built on my own hashlib and cipherlib.',
  features: [
    'TOTP, HOTP and Steam Guard codes',
    'Encrypted vaults under one passphrase',
    'Works offline, collects nothing',
    'Imports from Aegis, 2FAS, Bitwarden, andOTP and Ente Auth',
    'Encrypted backups you keep',
  ],
  platforms: ['Android', 'macOS', 'Windows', 'Linux', 'Web'],
  platformsNote: 'iOS coming later',
};

/**
 * Skills by area, strongest first. Keep in step with the résumé (resume/main.tex).
 * `usedIn` lists the proof: ids from src/content/work (links to the case study)
 * or src/content/oss (links to the project). An unknown id fails the build.
 */
export const skills: { area: string; focus?: boolean; tools: string[]; usedIn: string[] }[] = [
  {
    area: 'Frontend',
    focus: true,
    tools: ['React', 'Next.js', 'Vue', 'Material UI', 'Core Web Vitals'],
    usedIn: ['website-builder', 'smarter-ai-dashboard', 'national-biometric-id'],
  },
  {
    area: 'Real-time video',
    tools: ['WebRTC', 'Video SDK', 'Client-side caching'],
    usedIn: ['smarter-ai-dashboard'],
  },
  {
    area: 'Backend & data',
    tools: ['Node.js', 'NestJS', 'Express', 'Spring Boot', 'Spring Cloud', 'FastAPI', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
    usedIn: ['website-builder', 'national-biometric-id', 'kyc-platform', 'lightnovel-crawler'],
  },
  {
    area: 'Mobile',
    tools: ['Flutter', 'Android', 'iOS'],
    usedIn: ['national-biometric-id', 'kyc-platform', 'algomatrix'],
  },
  {
    area: 'Cloud & delivery',
    tools: ['Docker', 'Kubernetes', 'AWS', 'GitLab CI', 'Jenkins', 'Claude Code'],
    usedIn: ['website-builder', 'saipm', 'national-biometric-id'],
  },
  {
    area: 'Identity & cryptography',
    tools: ['Face matching', 'ID card OCR', 'Hashing', 'AEAD', 'Post-quantum'],
    usedIn: ['national-biometric-id', 'kyc-platform', 'hashlib', 'cipherlib'],
  },
];

/** Programming languages, most used first. Listed once, so they are not repeated in the areas above */
export const codeLanguages = ['TypeScript', 'JavaScript', 'Python', 'Java', 'Dart', 'C'];

export const recognition = {
  /** Onsite ICPC results with public standings (icpc.global names each regional by its World Finals season) */
  icpc: [
    {
      place: '12th',
      event: 'ICPC Asia Dhaka Regional 2015',
      team: 'SUST_FireFingers',
      url: 'https://icpc.global/regionals/finder/dhaka-2016/standings?table_1OHm_filter=teamName%23SUST%5C_FireFingers',
    },
    {
      place: '37th',
      event: 'ICPC Asia Dhaka Regional 2016',
      team: 'SUST_Rhythmic',
      url: 'https://icpc.global/regionals/finder/dhaka-2017/standings?table_1OHm_filter=teamName%23SUST%5C_Rhythmic',
    },
  ],
  contests: [
    { place: '12th', event: 'ACM-ICPC Asia Regional, Dhaka Site 2015' },
    { place: '2nd runner-up', event: 'IUT IUPC 2015' },
    { place: '11th', event: 'SUB IUPC 2016' },
    { place: '12th', event: 'RUET NCPC 2015' },
  ],
  problemsSolved: '2,000+',
  publication: {
    title: 'An Automated System to Detect and Recognize Vehicle License Plates of Bangladesh',
    venue: 'IEEE ICCIT 2017',
    url: 'https://doi.org/10.1109/ICCITECHN.2017.8281781',
  },
  education: {
    degree: 'B.Sc. Computer Science & Engineering',
    school: 'Shahjalal University of Science and Technology (SUST)',
    url: 'https://sust.edu/',
    period: '2013 – 2017',
    grade: 'CGPA 3.67 / 4.00',
  },
};
