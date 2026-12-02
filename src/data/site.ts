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
  availability: 'Open to full-time roles & contract work',
  relocation: 'Open to remote or relocation',
  headline: 'I build software that millions rely on.',
  intro:
    'Senior full-stack engineer with 9+ years shipping large-scale web apps, real-time video systems and developer platforms. Frontend architecture and performance are my specialty, backed by solid Node.js, Python and Spring Boot experience.',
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
  'Smarter AI · Geotab',
  'TigerIT',
  'United Commercial Bank',
  'ONE Bank',
  'AlgoMatrix',
];

/** Headline numbers. `count` + `suffix` drive the count-up animation; `value` is what shows without JS. */
export const impact = [
  { value: '2M+', count: 2, suffix: 'M+', label: 'customers on the Website Builder I build at group.one' },
  { value: '20×', count: 20, suffix: '×', label: 'faster dashcam video start, 10 s down to 500 ms' },
  { value: '40%', count: 40, suffix: '%', label: 'faster identification on a national biometric ID platform' },
  { value: '2,700+', count: 2700, suffix: '+', label: 'GitHub stars on open source I founded' },
  { value: '115k+', count: 115, suffix: 'k+', label: 'downloads of my Dart cryptography packages' },
  { value: '9+ yrs', count: 9, suffix: '+ yrs', label: 'shipping production software across SaaS, IoT, government and banking, at four companies' },
];

export const orgs = [
  {
    id: 'lncrawl',
    name: 'lncrawl',
    url: 'https://github.com/lncrawl',
    linkLabel: 'github.com/lncrawl',
    blurb: 'Lightnovel Crawler and the tooling around it. Started in 2017, now a community of 480+ contributors.',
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

export const skills = [
  { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Material UI', 'Web performance', 'Core Web Vitals'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'Nest.js', 'FastAPI', 'Spring Boot'] },
  { group: 'Architecture', items: ['Scalable UI systems', 'Microservices', 'Event-driven systems', 'WebRTC / P2P streaming'] },
  { group: 'Cloud & DevOps', items: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Jenkins', 'GitLab CI'] },
  { group: 'Data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'] },
  { group: 'Languages & AI tooling', items: ['TypeScript', 'Python', 'Java', 'C++', 'Claude Code', 'MCP'] },
];

export const recognition = {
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
    period: '2013 – 2017',
    grade: 'CGPA 3.67 / 4.00',
  },
};
