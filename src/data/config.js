/**
 * ─────────────────────────────────────────────────────────────
 *  Central personal configuration
 *  The site's facts come from here (taken from Joe's résumé).
 *  Edit this file to update the page; the layout lives in src/components.
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: 'Joe Joseph',
  title: 'Full stack developer',
  location: 'Cherthala, Kerala',
  availability: 'Open to software and AI/ML engineering roles',

  // /public/resume.pdf is the web copy of the résumé (no phone number).
  resume: '/resume.pdf',
  resumeFileName: 'Joe-Joseph-Resume.pdf',
}

export const links = {
  email: 'joekumbalassery@gmail.com',
  github: 'https://github.com/hpesojeoj',
  linkedin: 'https://www.linkedin.com/in/hpesojeoj/',
}

/**
 * Contact form delivery.
 * Leave null to open the visitor's email app with the message filled in
 * (uses links.email). For direct delivery, create a free form at
 * https://formspree.io and paste its endpoint, e.g. 'https://formspree.io/f/abcdwxyz'.
 */
export const formEndpoint = null

/**
 * Skill groups, as on the résumé.
 */
export const skillGroups = [
  {
    title: 'Languages',
    items: [
      { name: 'JavaScript' },
      { name: 'Python' },
      { name: 'Dart' },
      { name: 'SQL' },
      { name: 'PHP' },
      { name: 'HTML' },
      { name: 'CSS' },
    ],
  },
  {
    title: 'Frontend and mobile',
    items: [
      { name: 'React' },
      { name: 'React Native' },
      { name: 'Flutter' },
    ],
  },
  {
    title: 'Backend',
    items: [
      { name: 'Node.js' },
      { name: 'Express.js' },
      { name: 'Flask' },
      { name: 'REST APIs' },
      { name: 'Microservices' },
    ],
  },
  {
    title: 'Databases',
    items: [
      { name: 'MongoDB (Mongoose)' },
      { name: 'PostgreSQL' },
      { name: 'MySQL' },
    ],
  },
  {
    title: 'AI/ML and NLP',
    items: [
      { name: 'MuRIL' },
      { name: 'ViT' },
      { name: 'Multimodal learning' },
      { name: 'Naive Bayes' },
      { name: 'TF-IDF' },
      { name: 'EasyOCR' },
      { name: 'XAI (LIME, SHAP, Grad-CAM)' },
    ],
  },
  {
    title: 'Tools and platforms',
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Docker' },
      { name: 'Shopify' },
      { name: 'WordPress' },
    ],
  },
]

/**
 * Projects. `art` picks the drawing in src/components/Projects.jsx; 'spam' is the checker near the top
 * of the page. Set `github` or `demo` to a URL and the project gets a link.
 */
export const projects = [
  {
    title: 'SpamShield',
    label: 'Flask, Node.js, React, React Native',
    line: 'Detects SMS spam with Naive Bayes on TF-IDF in a Flask service, used by a Node.js API, a React site and a React Native app.',
    art: 'spam',
    github: null,
    demo: null,
  },
  {
    title: 'Explainable meme classification',
    label: 'MuRIL, ViT, EasyOCR, LIME, SHAP',
    line: 'Built to classify Malayalam memes, and tested so far on an English dataset. EasyOCR and MuRIL read the text, ViT reads the image, and LIME, SHAP and Grad-CAM explain each call.',
    art: 'meme',
    github: null,
    demo: null,
  },
  {
    title: 'Instagram clone',
    label: 'Flutter, Dart',
    line: 'A cross-platform photo-sharing app in Flutter and Dart, modelled on the core screens of Instagram.',
    art: 'insta',
    github: null,
    demo: null,
  },
]

/** Experience, newest first. `short` is the name set large. */
export const experience = [
  {
    role: 'Hospital IT Department Intern',
    short: 'Medanta Hospital',
    org: 'Medanta Hospital, Gurugram',
    period: 'May to June 2026',
    line: 'Built an IT helpdesk ticketing system in Flutter with a Node.js and MongoDB backend in four weeks, with roles for staff, technicians and admins. Also worked on WebEMR, adding floor-based patient filtering for nurses.',
  },
  {
    role: 'Freelance Web Developer',
    short: 'Freelance',
    org: 'Shopify and WordPress',
    period: '2026 to now',
    line: 'Maintain the Shopify store for Bhaagyavaan, adding barcode serial-number tracking per delivery, and customise the WordPress site of Hotel Bobina, Gorakhpur.',
  },
  {
    role: 'Flutter Developer Intern',
    short: 'ICT Academy',
    org: 'ICT Academy of Kerala, Technopark',
    period: 'June 2025',
    line: 'Built cross-platform mobile app features in Flutter and Dart with a mentor.',
  },
]

export const education = [
  {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'Amal Jyothi College of Engineering, Kanjirappally',
    detail: 'APJ Abdul Kalam Technological University, 2023 to 2027',
    result: 'CGPA 8.22',
  },
  {
    degree: 'Class XII (CBSE)',
    institution: 'Little Flower School, Harraiya',
    detail: null,
    result: '88%',
  },
]

export const certifications = [
  { name: 'NPTEL: Database Management Systems; Cloud Computing', note: 'Certifications' },
  { name: 'NASA Space Apps Challenge', note: 'Three editions' },
  { name: 'AI Club, Amal Jyothi College of Engineering', note: 'Media team, 2026 to 2027' },
]
