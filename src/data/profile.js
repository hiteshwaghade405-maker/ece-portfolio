/**
 * ============================================================================
 * EDITABLE PROFILE CONFIGURATION
 * ============================================================================
 * This is the single place to update your name, monogram initials, bio,
 * availability status, photo, intro video, resume PDF path, and contact email.
 *
 * HOW TO EDIT:
 * 1. Replace placeholder values (like "[Your Full Name]") with your real info.
 * 2. Place your profile photo in `public/assets/profile.jpg` and set
 *    `profileImage: '/assets/profile.jpg'`.
 * 3. Place your resume PDF in `public/resume.pdf` and set
 *    `resume.fileUrl: '/resume.pdf'`.
 * 4. Do NOT put private phone numbers, home addresses, or API secrets here.
 */

export const profile = {
  // Display name & initials used for the navbar logo/monogram
  fullName: '[Your Full Name]',
  shortName: '[Your Name]',
  monogram: 'EC', // Change to your own initials, e.g. 'AP' or 'RS'
  isNamePlaceholder: true, // Set to false once you enter your real name

  // Core identity
  title: 'Electronics and Communication Engineering Student',
  academicYear: 'Second Year',
  institution: 'Kavikulguru Institute of Technology and Science, Ramtek',
  location: 'Maharashtra, India',
  regionDetail: 'Ramtek, Nagpur region, Maharashtra, India',

  // Primary focus areas shown on the homepage & skill network
  interests: [
    'Embedded Systems',
    'Artificial Intelligence',
    'Electronics',
    'IoT',
    'Robotics',
  ],

  // Hero introductory statement
  intro:
    'I am an Electronics and Communication Engineering student passionate about building practical technology solutions by combining electronics, embedded systems and intelligent software. I enjoy learning new technologies, developing projects and continuously improving my technical and professional skills.',

  // Availability indicator badge (set `show: false` to hide it)
  availability: {
    show: true,
    label: 'Open to Internships & Technical Collaborations',
    sublabel: 'Update status anytime in src/data/profile.js',
  },

  // Profile photo (leave empty string to show a clean monogram placeholder)
  profileImage: '',
  profileImageAlt: 'Profile photograph placeholder',

  // Optional introduction video (YouTube/Vimeo embed URL or local `/assets/intro.mp4`)
  introVideo: {
    title: 'Personal Introduction Video',
    description:
      'A short introduction covering my engineering background, current learning focus, and technical interests.',
    thumbnailUrl: '', // e.g. '/assets/video-thumbnail.jpg'
    videoUrl: '', // e.g. '/assets/intro.mp4' or 'https://www.youtube.com/embed/VIDEO_ID'
    duration: '', // e.g. '1:30'
    status: 'Placeholder — Ready to Upload',
  },

  // Resume settings
  resume: {
    fileUrl: '', // Place PDF in public/resume.pdf and set '/resume.pdf'
    fileName: 'ECE_Student_Resume.pdf',
    lastUpdated: 'Pending Upload', // Update e.g. 'December 2026'
    note: 'Add your official resume PDF to public/resume.pdf and update fileUrl in src/data/profile.js. You can also use the Print / Save PDF button below for a clean sheet generated from your verified portfolio data.',
  },

  // Public contact email (leave empty string until you want to display it)
  email: '', // e.g. 'your.name@example.com'

  // Contact form backend configuration
  // Supported mode: 'unconfigured' | 'formspree'
  // If using Formspree, set endpoint in a Vite env variable `VITE_FORMSPREE_ENDPOINT`
  // inside `.env` (never commit secrets or private API keys to Git).
  contactForm: {
    provider: import.meta.env.VITE_FORMSPREE_ENDPOINT ? 'formspree' : 'unconfigured',
    formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || '',
  },

  // About Me content
  about: {
    summary:
      'I am currently pursuing Electronics and Communication Engineering as a Second Year student at Kavikulguru Institute of Technology and Science, Ramtek. My academic focus connects foundational circuit and digital logic concepts with modern embedded systems, software programming, and intelligent automation.',
    learningPhilosophy:
      'I believe engineering competence is built layer by layer: first understanding core fundamentals deeply, then practicing consistently through labs and code, and finally applying concepts to real hardware-software prototypes while documenting what actually works—and what still needs improvement.',
    strengths: [
      {
        title: 'Structured Learning Mindset',
        description:
          'Breaking complex ECE topics—from VHDL logic to microcontroller peripherals—into clear, verifiable milestones.',
      },
      {
        title: 'Cross-Disciplinary Curiosity',
        description:
          'Combining electronics hardware thinking with software development, AI concepts, and clear communication.',
      },
      {
        title: 'Honest Technical Documentation',
        description:
          'Clearly distinguishing between completed work, active experiments, and early-stage project concepts.',
      },
      {
        title: 'Continuous Professional Growth',
        description:
          'Actively building communication, teamwork, and business fundamentals alongside core engineering skills.',
      },
    ],
    shortTermGoals: [
      'Strengthen foundations in C, Embedded C, Python, and Data Structures.',
      'Gain hands-on practice with microcontrollers (Arduino, ESP32, STM32) and protocols (UART, SPI, I2C).',
      'Build and thoroughly document practical embedded systems and digital electronics projects.',
      'Contribute actively to technical discussions and collaborative activities in the Electromatrix Forum.',
      'Prepare a verified portfolio and resume for upcoming engineering internships.',
    ],
    longTermGoals: [
      'Develop strong expertise at the intersection of Embedded Systems, Electronics, IoT, and AI.',
      'Contribute to reliable hardware-software products and research-driven engineering teams.',
      'Prepare systematically for GATE ECE and explore R&D, PSU, and core industry opportunities.',
      'Grow into a well-rounded engineer with strong technical depth, communication clarity, and business awareness.',
    ],
    timeline: [
      {
        period: 'Schooling Foundation',
        title: 'Secondary & Higher Secondary Education (PCMB)',
        description:
          'Completed Class 10 (80.20%) and Class 12 in the PCMB stream (59.20%), building an analytical base in physics, chemistry, mathematics, and biology.',
        status: 'Completed',
      },
      {
        period: 'First Year — Engineering',
        title: 'Core Engineering Foundations at KITS Ramtek',
        description:
          'Entered Electronics and Communication Engineering and completed First Year with a CGPA of 8.37, establishing fundamentals in engineering sciences and programming.',
        status: 'Completed',
      },
      {
        period: 'Second Year — Current',
        title: 'Core ECE, Embedded Systems & Electromatrix Forum',
        description:
          'Exploring analog/digital electronics, VHDL, microcontrollers, software fundamentals, and participating as an Executive Member of the Electromatrix Forum.',
        status: 'In Progress',
      },
      {
        period: 'Upcoming Milestones',
        title: 'Internships, Prototypes & Specialisation',
        description:
          'Planning deeper embedded hardware projects, communication protocol practice, technical internships, and structured GATE ECE preparation.',
        status: 'Planned',
      },
    ],
  },

  // Copyright / footer metadata
  siteMeta: {
    brandTagline: 'Electronics, Embedded Systems & Intelligent Software',
    lastPortfolioUpdate: 'Editable React + Vite Portfolio',
  },
};
