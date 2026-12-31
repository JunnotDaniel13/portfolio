export const personal = {
  name: 'Jerenason Junnot Daniel',
  email: 'jerenasonjunnot@gmail.com',
  phone: '+261 34 07 677 91',
  phoneHref: '+261340767791',
  address: 'Antananarivo, Madagascar',
  resume: { en: '/Junnot-Daniel-Resume.pdf', fr: '/Junnot-Daniel-CV.pdf' }, // ATS-friendly PDFs built from cv/cv.tex and cv/cv-fr.tex
  source: 'https://github.com/JunnotDaniel13/portfolio',
  social: [
    { label: 'GitHub', href: 'https://github.com/junnot-daniel' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/junnot-daniel' },
    { label: 'X (Twitter)', href: 'https://twitter.com/junnotdaniel' },
    { label: 'Facebook', href: 'https://www.facebook.com/junnot.daniel/' },
  ],
} as const

export const sections = [
  { id: 'work' },
  { id: 'experience' },
  { id: 'recommendation' },
  { id: 'about' },
  { id: 'skills' },
  { id: 'education' },
  { id: 'contact' },
] as const

// The hero "cross-section": each layer names the tools used at that depth and links to the experience bullets
// that belong to it (bullet numbers refer to experience.solar.bN). Every bullet appears in exactly one layer.
export const layers = [
  { id: 'browser', tools: ['HTML5', 'CSS3', 'Responsive Design'], bullets: [6] },
  { id: 'interface', tools: ['React', 'Next.js', 'Angular', 'Tailwind CSS'], bullets: [1] },
  { id: 'api', tools: ['Node.js', 'FastAPI', 'Laravel', 'Express', 'Hono.js'], bullets: [3, 4] },
  { id: 'data', tools: ['PostgreSQL', 'MySQL', 'MongoDB'], bullets: [2] },
  { id: 'delivery', tools: ['Docker', 'Nginx', 'Git'], bullets: [5] },
] as const

// Screens captured from the public Pulse demo (sample data). Sources: assets-src/projects/pulse-tour/.
export const pulseScreens = ['overview', 'users', 'team', 'billing', 'command', 'dark'] as const

export const projects = [
  {
    id: 'pulse',
    tools: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Stripe', 'Tailwind CSS'],
    // Only projects with a public URL get a link. The source repository is private, so there is no source link.
    demo: 'https://pulse-dashboard-theta-swart.vercel.app/',
  },
] as const

export const experiences = [
  { id: 'solar', company: 'Solar Transit Ltd (FINAMAD)', stack: ['TypeScript', 'React', 'Next.js', 'Node.js', 'Laravel', 'FastAPI', 'PostgreSQL', 'MySQL', 'Docker'] },
] as const

export const skillGroups = [
  { id: 'languages', skills: ['TypeScript', 'JavaScript (ES6+)', 'PHP', 'Python', 'HTML5', 'CSS3', 'SQL'] },
  { id: 'frontend', skills: ['React', 'Next.js', 'Angular', 'Tailwind CSS', 'Responsive Design', 'RESTful APIs'] },
  { id: 'backend', skills: ['Node.js', 'Express', 'FastAPI', 'Hono.js', 'Laravel', 'Microservices Architecture'] },
  { id: 'databases', skills: ['PostgreSQL', 'MySQL', 'MongoDB'] },
  { id: 'tools', skills: ['Git', 'GitHub', 'Docker', 'Postman', 'Linux/Vim', 'Nginx', 'Figma', 'Agile/Scrum'] },
] as const

export const education = [
  { id: 'byu', institution: 'BYU-Pathway Worldwide / BYU-Idaho' },
  { id: 'isim', institution: 'Institut Supérieur de l’Informatique et du Management d’Entreprise' },
] as const

export const normalizedTechnologyNames = [
  'Next.js', 'Node.js', 'Express', 'Tailwind CSS', 'NestJS', 'React', 'Angular',
  'MongoDB', 'MySQL', 'PostgreSQL', 'TypeScript', 'JavaScript (ES6+)', 'HTML5',
  'CSS3', 'SQL', 'FastAPI', 'Hono.js', 'Laravel', 'PHP', 'Python', 'Docker',
  'Git', 'GitHub', 'Postman', 'Linux/Vim', 'Nginx', 'Figma', 'Agile/Scrum',
  'Responsive Design', 'RESTful APIs', 'Microservices Architecture',
] as const
