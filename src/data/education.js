/**
 * ============================================================================
 * EDITABLE EDUCATION DATA
 * ============================================================================
 * Update your official degree title (B.Tech or B.E.), semester-wise SGPA,
 * subjects, and academic records here.
 *
 * IMPORTANT: Do NOT invent current or future semester results. Keep fields
 * set to `null` until your official marksheets are released.
 */

export const education = [
  {
    id: 'current-degree',
    level: 'Undergraduate Degree',
    degree: 'Bachelor of Technology / Bachelor of Engineering (Confirm Official Title)',
    branch: 'Electronics and Communication Engineering',
    institution: 'Kavikulguru Institute of Technology and Science, Ramtek',
    location: 'Ramtek, Nagpur region, Maharashtra, India',
    period: 'Current — Second Year',
    status: 'In Progress',
    highlightLabel: 'First-Year CGPA',
    highlightValue: '8.37',
    notes: [
      'Currently enrolled in the Second Year of Electronics and Communication Engineering.',
      'Confirm and update the exact official degree title (B.Tech or B.E.) in src/data/education.js.',
      'Semester-wise SGPA entries below remain editable until official results are published.',
    ],
    semesters: [
      { semester: 'Semester 1', sgpa: null, status: 'Editable — Add Result', notes: '' },
      { semester: 'Semester 2', sgpa: null, status: 'Editable — Add Result', notes: '' },
      { semester: 'Semester 3', sgpa: null, status: 'In Progress / Upcoming', notes: '' },
      { semester: 'Semester 4', sgpa: null, status: 'Upcoming', notes: '' },
    ],
    focusSubjects: [
      'Analog Electronics',
      'Digital Electronics',
      'Electronic Devices',
      'Circuit Analysis',
      'VHDL & Logic Design',
      'Microprocessors & Microcontrollers',
      'Engineering Mathematics',
      'C & Python Programming',
    ],
  },
  {
    id: 'class-12',
    level: 'Higher Secondary (Class 12)',
    degree: 'Higher Secondary Certificate (HSC)',
    branch: 'Science — PCMB (Physics, Chemistry, Mathematics, Biology)',
    institution: 'Editable — Add School / Junior College Name',
    location: 'Maharashtra, India',
    period: 'Completed',
    status: 'Completed',
    highlightLabel: 'Percentage',
    highlightValue: '59.20%',
    notes: ['Completed higher secondary education in the PCMB stream.'],
    semesters: [],
    focusSubjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology'],
  },
  {
    id: 'class-10',
    level: 'Secondary (Class 10)',
    degree: 'Secondary School Certificate (SSC)',
    branch: 'General Studies',
    institution: 'Editable — Add School Name',
    location: 'Maharashtra, India',
    period: 'Completed',
    status: 'Completed',
    highlightLabel: 'Percentage',
    highlightValue: '80.20%',
    notes: ['Completed secondary school education with strong academic performance.'],
    semesters: [],
    focusSubjects: ['Mathematics', 'Science', 'English', 'Social Studies'],
  },
];
