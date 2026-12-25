/**
 * ============================================================================
 * EDITABLE SKILLS & DIGITAL IDENTITY NETWORK DATA
 * ============================================================================
 * This file powers BOTH:
 * 1. The Interactive Skill Network (/network)
 * 2. The Technical, Soft, and Business Skills pages (/skills)
 *
 * ALLOWED SKILL STATUSES (keep honest — never mark Completed unless confirmed):
 * - 'Learning'
 * - 'Beginner'
 * - 'Intermediate'
 * - 'Practicing'
 * - 'Project Applied'
 * - 'Completed'
 * - 'Planned'        (used for future roadmap / career goal items)
 * - 'Interest'       (used for hobbies / career directions)
 *
 * HOW TO UPDATE:
 * Change any item's `status`, `proficiencyLabel`, or `description` below,
 * and both the Skills page and Interactive Network update automatically.
 */

export const STATUS_META = {
  Learning: {
    label: 'Learning',
    color: '#0284c7',
    bgLight: 'bg-sky-50 text-sky-700 border-sky-200',
    bgDark: 'dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/70',
    dot: 'bg-sky-500',
    level: 1,
  },
  Beginner: {
    label: 'Beginner',
    color: '#0d9488',
    bgLight: 'bg-teal-50 text-teal-700 border-teal-200',
    bgDark: 'dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800/70',
    dot: 'bg-teal-500',
    level: 2,
  },
  Practicing: {
    label: 'Practicing',
    color: '#d97706',
    bgLight: 'bg-amber-50 text-amber-700 border-amber-200',
    bgDark: 'dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70',
    dot: 'bg-amber-500',
    level: 3,
  },
  Intermediate: {
    label: 'Intermediate',
    color: '#2563eb',
    bgLight: 'bg-blue-50 text-blue-700 border-blue-200',
    bgDark: 'dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/70',
    dot: 'bg-blue-500',
    level: 4,
  },
  'Project Applied': {
    label: 'Project Applied',
    color: '#059669',
    bgLight: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    bgDark: 'dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70',
    dot: 'bg-emerald-500',
    level: 5,
  },
  Completed: {
    label: 'Completed',
    color: '#0f766e',
    bgLight: 'bg-teal-100 text-teal-800 border-teal-300',
    bgDark: 'dark:bg-teal-900/60 dark:text-teal-200 dark:border-teal-700',
    dot: 'bg-teal-600',
    level: 5,
  },
  Planned: {
    label: 'Planned',
    color: '#64748b',
    bgLight: 'bg-slate-100 text-slate-600 border-slate-200',
    bgDark: 'dark:bg-slate-800/80 dark:text-slate-300 dark:border-slate-700',
    dot: 'bg-slate-400',
    level: 0,
  },
  Interest: {
    label: 'Interest',
    color: '#4f46e5',
    bgLight: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    bgDark: 'dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/70',
    dot: 'bg-indigo-500',
    level: 0,
  },
};

export const technicalSkillGroups = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Core programming languages, logic building, and foundational problem-solving concepts.',
    items: [
      { id: 'c-lang', name: 'C', status: 'Learning', description: 'Procedural programming, pointers, memory fundamentals, and logic building.' },
      { id: 'python', name: 'Python', status: 'Learning', description: 'Scripting, problem solving, and introductory automation and AI exploration.' },
      { id: 'embedded-c', name: 'Embedded C', status: 'Learning', description: 'Low-level C programming tailored for microcontrollers and hardware registers.' },
      { id: 'javascript', name: 'JavaScript', status: 'Beginner', description: 'Modern frontend scripting for web interfaces and portfolio development.' },
      { id: 'programming-basics', name: 'Basic Programming Concepts', status: 'Practicing', description: 'Variables, control flow, functions, modular design, and debugging habits.' },
      { id: 'dsa', name: 'Data Structures & Algorithms', status: 'Learning', description: 'Arrays, linked lists, stacks, queues, searching, sorting, and complexity basics.' },
    ],
  },
  {
    id: 'electronics',
    title: 'Electronics',
    description: 'Core analog, digital, and hardware logic design subjects from the ECE curriculum.',
    items: [
      { id: 'analog-electronics', name: 'Analog Electronics', status: 'Learning', description: 'Diodes, BJTs, MOSFETs, amplifiers, and continuous-time signal behaviour.' },
      { id: 'digital-electronics', name: 'Digital Electronics', status: 'Practicing', description: 'Boolean algebra, logic gates, combinational and sequential circuits.' },
      { id: 'electronic-devices', name: 'Electronic Devices', status: 'Learning', description: 'Semiconductor fundamentals, PN junctions, and device characteristics.' },
      { id: 'circuit-analysis', name: 'Circuit Analysis', status: 'Learning', description: 'Network theorems, KVL/KCL, transient response, and AC/DC analysis.' },
      { id: 'vhdl', name: 'VHDL', status: 'Practicing', description: 'Hardware description language for modeling combinational and sequential logic.' },
      { id: 'logic-design', name: 'Logic Design', status: 'Practicing', description: 'Karnaugh maps, adders, multiplexers, encoders, flip-flops, and FSM basics.' },
      { id: 'microprocessors', name: 'Microprocessors & Microcontrollers', status: 'Learning', description: 'Architecture, memory mapping, instruction cycles, and peripheral interfacing.' },
    ],
  },
  {
    id: 'embedded-systems',
    title: 'Embedded Systems',
    description: 'Microcontroller platforms, hardware peripherals, communication buses, and RTOS concepts.',
    items: [
      { id: 'arduino', name: 'Arduino', status: 'Practicing', description: 'Rapid prototyping with sensors, actuators, and serial debugging.' },
      { id: 'esp32', name: 'ESP32', status: 'Learning', description: 'Wi-Fi/Bluetooth-enabled microcontroller exploration for connected IoT nodes.' },
      { id: 'stm32', name: 'STM32', status: 'Planned', description: 'ARM Cortex-M microcontrollers targeted for deeper bare-metal embedded work.' },
      { id: 'gpio', name: 'GPIO', status: 'Learning', description: 'Digital input/output configuration, pull-ups, and basic interfacing.' },
      { id: 'adc-dac', name: 'ADC & DAC', status: 'Learning', description: 'Analog-to-digital and digital-to-analog signal conversion fundamentals.' },
      { id: 'pwm', name: 'PWM', status: 'Learning', description: 'Pulse-width modulation for motor control, dimming, and servo positioning.' },
      { id: 'timers', name: 'Timers', status: 'Planned', description: 'Hardware timer/counter configuration for precise timing and delays.' },
      { id: 'interrupts', name: 'Interrupts', status: 'Planned', description: 'Event-driven firmware handling using external and timer interrupts.' },
      { id: 'uart', name: 'UART', status: 'Learning', description: 'Asynchronous serial communication for debugging and module interfacing.' },
      { id: 'spi', name: 'SPI', status: 'Planned', description: 'High-speed synchronous serial bus for displays, sensors, and flash memory.' },
      { id: 'i2c', name: 'I2C', status: 'Planned', description: 'Two-wire multi-device bus for sensors, OLEDs, and RTC modules.' },
      { id: 'can', name: 'CAN', status: 'Planned', description: 'Controller Area Network protocol used in automotive and industrial systems.' },
      { id: 'freertos', name: 'FreeRTOS', status: 'Planned', description: 'Real-time operating system tasks, queues, semaphores, and scheduling.' },
    ],
  },
  {
    id: 'tools-platforms',
    title: 'Tools & Platforms',
    description: 'Engineering development environments, simulation tools, CAD, and version control.',
    items: [
      { id: 'vscode', name: 'VS Code', status: 'Practicing', description: 'Primary editor for C, Python, web development, and Git integration.' },
      { id: 'git', name: 'Git', status: 'Learning', description: 'Local version control, commits, branching, and project history tracking.' },
      { id: 'github', name: 'GitHub', status: 'Learning', description: 'Remote repository hosting, documentation, and portfolio versioning.' },
      { id: 'matlab', name: 'MATLAB', status: 'Beginner', description: 'Numerical computation, signal plotting, and engineering simulation basics.' },
      { id: 'multisim', name: 'Multisim', status: 'Learning', description: 'Circuit schematic capture and analog/digital simulation labs.' },
      { id: 'vivado', name: 'Vivado', status: 'Learning', description: 'Xilinx FPGA/VHDL design entry, simulation, and synthesis exploration.' },
      { id: 'linux', name: 'Linux', status: 'Beginner', description: 'Command-line navigation, file permissions, and developer environment basics.' },
      { id: 'fusion360', name: 'Fusion 360', status: 'Beginner', description: '3D CAD modelling concepts for mechanical enclosures and prototypes.' },
      { id: 'pcb-tools', name: 'PCB Design Tools', status: 'Planned', description: 'Schematic-to-layout PCB workflow exploration (e.g. KiCad).' },
    ],
  },
  {
    id: 'emerging-tech',
    title: 'Emerging Technologies',
    description: 'Interdisciplinary areas I am exploring alongside core ECE studies.',
    items: [
      { id: 'iot', name: 'Internet of Things (IoT)', status: 'Learning', description: 'Connecting embedded sensor nodes to networks, dashboards, and cloud APIs.' },
      { id: 'ai', name: 'Artificial Intelligence', status: 'Learning', description: 'Foundational AI concepts and integrating intelligence with engineering systems.' },
      { id: 'ml', name: 'Machine Learning', status: 'Beginner', description: 'Introductory understanding of data-driven models and classification tasks.' },
      { id: 'robotics', name: 'Robotics', status: 'Learning', description: 'Combining sensors, actuators, microcontrollers, and control logic.' },
      { id: 'vlsi', name: 'VLSI', status: 'Planned', description: 'Integrated circuit design, digital synthesis, and semiconductor domain interest.' },
      { id: 'pcb-design', name: 'PCB Design', status: 'Planned', description: 'Designing reliable custom circuit boards for future hardware prototypes.' },
      { id: 'edge-computing', name: 'Edge Computing', status: 'Planned', description: 'Running lightweight inference and processing directly on embedded devices.' },
      { id: 'automation', name: 'Automation', status: 'Learning', description: 'Sensor-driven workflows reducing manual effort in practical systems.' },
    ],
  },
];

export const softSkills = [
  { id: 'spoken-english', name: 'Spoken English', status: 'Practicing', description: 'Actively improving fluency, clarity, and technical vocabulary for professional conversations.' },
  { id: 'public-speaking', name: 'Public Speaking', status: 'Practicing', description: 'Building confidence speaking clearly in front of student groups and academic audiences.' },
  { id: 'presentation-skills', name: 'Presentation Skills', status: 'Practicing', description: 'Structuring concise technical slides and communicating ideas logically.' },
  { id: 'technical-writing', name: 'Technical Writing', status: 'Learning', description: 'Documenting projects, architectures, and lab concepts in clear, structured prose.' },
  { id: 'professional-comm', name: 'Professional Communication', status: 'Practicing', description: 'Writing clear emails, summaries, and collaborative project updates.' },
  { id: 'teamwork', name: 'Teamwork', status: 'Practicing', description: 'Collaborating effectively with peers during labs, forums, and group projects.' },
  { id: 'leadership', name: 'Leadership', status: 'Learning', description: 'Developing ownership and coordination skills through student forum participation.' },
  { id: 'problem-solving', name: 'Problem Solving', status: 'Practicing', description: 'Breaking engineering problems into testable assumptions and structured steps.' },
  { id: 'critical-thinking', name: 'Critical Thinking', status: 'Practicing', description: 'Evaluating trade-offs, verifying sources, and questioning assumptions.' },
  { id: 'creative-thinking', name: 'Creative Thinking', status: 'Practicing', description: 'Exploring practical ways to combine electronics and software for everyday problems.' },
  { id: 'time-management', name: 'Time Management', status: 'Practicing', description: 'Balancing coursework, self-study, technical forums, and project ideation.' },
  { id: 'active-listening', name: 'Active Listening', status: 'Practicing', description: 'Listening carefully to feedback, requirements, and teammate perspectives.' },
  { id: 'adaptability', name: 'Adaptability', status: 'Practicing', description: 'Adjusting quickly when learning unfamiliar tools, subjects, or frameworks.' },
  { id: 'interview-skills', name: 'Interview Skills', status: 'Learning', description: 'Preparing to explain technical fundamentals and projects clearly and honestly.' },
  { id: 'networking', name: 'Networking', status: 'Learning', description: 'Building meaningful connections with mentors, seniors, professors, and peers.' },
];

export const businessSkills = [
  { id: 'sales-fundamentals', name: 'Sales Fundamentals', status: 'Learning', description: 'Understanding customer needs, value articulation, and ethical persuasion.' },
  { id: 'marketing-fundamentals', name: 'Marketing Fundamentals', status: 'Learning', description: 'Core concepts of positioning, target audience, and product messaging.' },
  { id: 'business-comm', name: 'Business Communication', status: 'Learning', description: 'Clear, outcome-oriented communication for stakeholders and teams.' },
  { id: 'financial-literacy', name: 'Financial Literacy', status: 'Learning', description: 'Understanding budgeting, saving, compounding, and responsible money habits.' },
  { id: 'banking-fundamentals', name: 'Banking Fundamentals', status: 'Beginner', description: 'Basic awareness of banking instruments, interest, and digital payment systems.' },
  { id: 'accounting-basics', name: 'Accounting Basics', status: 'Planned', description: 'Foundational concepts of income, expenses, assets, and liabilities.' },
  { id: 'negotiation', name: 'Negotiation', status: 'Learning', description: 'Collaborative problem-solving to reach fair, mutually beneficial outcomes.' },
  { id: 'entrepreneurship', name: 'Entrepreneurship', status: 'Interest', description: 'Studying how practical engineering ideas evolve into sustainable solutions.' },
  { id: 'project-management', name: 'Project Management', status: 'Learning', description: 'Planning scope, milestones, documentation, and iterative progress tracking.' },
  { id: 'personal-branding', name: 'Personal Branding', status: 'Practicing', description: 'Building an authentic, verifiable professional identity online and offline.' },
  { id: 'crm', name: 'Customer Relationship Management', status: 'Planned', description: 'Understanding structured relationship tracking and user feedback loops.' },
  { id: 'prof-networking', name: 'Professional Networking', status: 'Learning', description: 'Cultivating long-term, genuine professional relationships in engineering.' },
  { id: 'business-strategy', name: 'Business Strategy', status: 'Planned', description: 'Understanding how technical decisions align with broader organizational goals.' },
];

export const careerGoals = [
  { id: 'embedded-engineer', name: 'Embedded Systems Engineer', status: 'Interest', description: 'Long-term target role focused on microcontroller firmware, hardware interfacing, and reliable systems.' },
  { id: 'electronics-design', name: 'Electronics Design Engineer', status: 'Interest', description: 'Designing analog/digital circuits, schematics, and testable hardware systems.' },
  { id: 'ai-electronics', name: 'AI & Electronics Integration', status: 'Interest', description: 'Exploring intelligent edge devices combining embedded hardware and AI models.' },
  { id: 'iot-developer', name: 'IoT Developer', status: 'Interest', description: 'Building connected sensor-to-cloud monitoring and automation solutions.' },
  { id: 'vlsi-engineer', name: 'VLSI Engineer', status: 'Interest', description: 'Career path exploring RTL design, VHDL/Verilog, verification, and chip design.' },
  { id: 'rnd', name: 'Research & Development', status: 'Interest', description: 'Contributing to applied engineering research, prototyping, and experimentation.' },
  { id: 'internship', name: 'Technical Internship', status: 'Planned', description: 'Near-term goal: secure a relevant ECE, embedded, or software engineering internship.' },
  { id: 'gate-prep', name: 'GATE ECE Preparation', status: 'Planned', description: 'Structured preparation across core ECE subjects for postgraduate and PSU opportunities.' },
  { id: 'psu', name: 'PSU Opportunities', status: 'Planned', description: 'Exploring public-sector engineering roles requiring strong core fundamentals.' },
  { id: 'prof-growth', name: 'Professional Growth', status: 'Practicing', description: 'Consistent improvement across engineering, communication, and leadership capabilities.' },
];

// Utility helpers for charts and statistics (derived purely from editable arrays above)
export function getAllTechnicalSkills() {
  return technicalSkillGroups.flatMap((group) =>
    group.items.map((item) => ({ ...item, group: group.title, groupId: group.id }))
  );
}

export function getSkillStatusCounts(items) {
  const counts = {};
  for (const item of items) {
    counts[item.status] = (counts[item.status] || 0) + 1;
  }
  return Object.entries(counts).map(([status, count]) => ({
    status,
    count,
    color: STATUS_META[status]?.color || '#64748b',
  }));
}
