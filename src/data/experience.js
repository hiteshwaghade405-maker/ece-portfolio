/**
 * ============================================================================
 * EDITABLE EXPERIENCE & EXTRACURRICULAR ACTIVITIES
 * ============================================================================
 * Add college clubs, technical forums, volunteering, competitions, workshops,
 * or internships here. Never invent responsibilities or dates—only add what
 * you have genuinely participated in.
 */

export const experience = [
  {
    id: 'electromatrix-forum',
    organization: 'Electromatrix Forum',
    role: 'Executive Member',
    type: 'Technical Forum',
    period: 'Editable — Add Start Date to Present',
    location: 'KITS Ramtek',
    status: 'Active',
    description:
      'Departmental student technical forum entry. Update this description with your verified responsibilities, events assisted, and team contributions.',
    responsibilities: [
      // Add verified responsibilities here, for example:
      // 'Coordinated student participation for technical seminars.'
    ],
    evidenceLinks: [
      // Add certificate, photo, or event links here when available.
    ],
    note: 'Add verified responsibilities, dates, and contributions in src/data/experience.js.',
  },
];

// Available categories when adding new entries
export const experienceTypes = [
  'All',
  'Technical Forum',
  'College Club',
  'Workshop',
  'Hackathon',
  'Competition',
  'Volunteering',
  'Leadership',
  'Internship',
];
