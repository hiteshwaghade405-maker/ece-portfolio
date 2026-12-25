/**
 * Centralized navigation configuration used by the Navbar, Footer, and Search.
 */

export const primaryNavLinks = [
  { label: 'Home', to: '/' },
  { label: 'Skill Network', to: '/network', highlight: true },
  { label: 'Projects', to: '/projects' },
  { label: 'Skills', to: '/skills' },
  { label: 'About', to: '/about' },
  { label: 'Roadmap', to: '/roadmap' },
];

export const moreNavLinks = [
  { label: 'Education', to: '/education', description: 'Academic timeline & records' },
  { label: 'Experience & Activities', to: '/experience', description: 'Forums, clubs & teamwork' },
  { label: 'Certificates', to: '/certificates', description: 'Verified credentials gallery' },
  { label: 'Achievements', to: '/achievements', description: 'Competitions & milestones' },
  { label: 'Hobbies & Interests', to: '/hobbies', description: 'Life beyond academics' },
  { label: 'Resume & Intro Video', to: '/resume', description: 'PDF slot & printable view' },
];

export const allRoutes = [
  { label: 'Home', to: '/', keywords: ['home', 'hero', 'intro', 'overview', 'portfolio'] },
  { label: 'About Me', to: '/about', keywords: ['about', 'bio', 'goals', 'strengths', 'timeline'] },
  { label: 'Interactive Skill Network', to: '/network', keywords: ['network', 'map', 'graph', 'digital identity', 'branches'] },
  { label: 'Technical Skills', to: '/skills?tab=technical', keywords: ['technical', 'c', 'python', 'vhdl', 'embedded', 'arduino', 'esp32', 'stm32'] },
  { label: 'Soft Skills', to: '/skills?tab=soft', keywords: ['soft', 'communication', 'english', 'leadership', 'teamwork', 'speaking'] },
  { label: 'Business & Professional Skills', to: '/skills?tab=business', keywords: ['business', 'sales', 'marketing', 'finance', 'strategy', 'negotiation'] },
  { label: 'Education', to: '/education', keywords: ['education', 'college', 'kits', 'ramtek', 'cgpa', 'class 10', 'class 12', 'pcmb'] },
  { label: 'Projects', to: '/projects', keywords: ['projects', 'healthconnect', 'waste', 'iot', 'vhdl', 'robotics'] },
  { label: 'Certificates', to: '/certificates', keywords: ['certificates', 'courses', 'credentials', 'workshops'] },
  { label: 'Achievements', to: '/achievements', keywords: ['achievements', 'awards', 'competitions'] },
  { label: 'Experience & Activities', to: '/experience', keywords: ['experience', 'electromatrix', 'forum', 'club', 'activities'] },
  { label: 'Career Roadmap', to: '/roadmap', keywords: ['roadmap', 'career', 'gate', 'psu', 'internship', 'milestones'] },
  { label: 'Hobbies & Interests', to: '/hobbies', keywords: ['hobbies', 'interests', 'reading', 'fitness', 'innovation'] },
  { label: 'Resume & Intro Video', to: '/resume', keywords: ['resume', 'cv', 'pdf', 'video', 'download'] },
  { label: 'Contact', to: '/contact', keywords: ['contact', 'email', 'social', 'linkedin', 'github', 'message'] },
];
