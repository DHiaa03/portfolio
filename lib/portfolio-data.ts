export const PERSON = {
  fullName: 'Hamani Mohammed Dhiaeddine',
  displayName: 'DHIAEDDINE',
  title: 'Backend & AI Engineer',
  tagline:
    'I build solid infrastructures before the first line of business logic — scalable, maintainable, and built to evolve.',
  philosophy:
    'I focus on infrastructure and environment setup before development begins. Every project starts with the right foundation — prioritizing scalability, maintainability, zero technical debt, and a future-proof architecture that is ready to evolve.',
  email: 'mouhamedhamani492@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mouhamed-hamani-0018a639b',
  github: 'https://github.com/DHiaa03',
  photo: '/images/dhiaeddine.png',
}

export type SkillGroup = {
  category: string
  skills: string[]
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Backend & APIs',
    skills: ['FastAPI', 'Python', 'PHP', 'REST APIs', 'Pydantic', 'Redis'],
  },
  {
    category: 'AI & ML',
    skills: [
      'Neural Networks',
      'Machine Learning',
      'Scikit-learn',
      'ID3 Algorithm',
      'Joblib',
      'Model Training',
    ],
  },
  {
    category: 'Frontend',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    category: 'DevOps & Tools',
    skills: ['Docker', 'Git', 'GitHub', 'n8n', 'Linux'],
  },
  {
    category: 'Data',
    skills: ['Data Analysis', 'Data Cleaning', 'MySQL', 'Database Design'],
  },
  {
    category: 'Languages',
    skills: ['Python', 'PHP', 'JavaScript', 'C', 'HTML/CSS'],
  },
]

export type Project = {
  name: string
  description: string
  tech: string[]
  type: string
}

export const PROJECTS: Project[] = [
  {
    name: 'Network Intrusion Detection System',
    description:
      'AI-powered system that detects network attacks in real-time. Trained on 125,000 rows with 41 features. Detects threats like DoS attacks and more.',
    tech: ['FastAPI', 'Pydantic', 'Scikit-learn', 'Neural Networks', 'Joblib'],
    type: 'AI / Cybersecurity',
  },
  {
    name: 'Medical Diagnosis Predictor',
    description:
      'Intelligent system that predicts diseases based on symptoms using a decision tree model trained with the ID3 algorithm.',
    tech: ['Python', 'ID3 Algorithm', 'Machine Learning', 'Scikit-learn'],
    type: 'AI / Healthcare',
  },
  {
    name: 'AI-Powered E-commerce Manager',
    description:
      'Full e-commerce management platform where merchants can generate AI images, videos, voiceovers, and social posts automatically. Includes stock management via Gemini API.',
    tech: ['Gemini API', 'FastAPI', 'Python', 'AI Generation'],
    type: 'AI / E-commerce',
  },
  {
    name: 'Accessibility Platform',
    description:
      'Web platform designed specifically for people with special needs, focusing on accessibility standards and inclusive UX.',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    type: 'Accessibility / Web',
  },
  {
    name: 'Business Automation System',
    description:
      'Full workflow automation for managing employees via Email, Google Sheets, and Telegram — built entirely with n8n.',
    tech: ['n8n', 'Google Sheets API', 'Telegram Bot', 'Email Automation'],
    type: 'Automation / Productivity',
  },
]

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]
