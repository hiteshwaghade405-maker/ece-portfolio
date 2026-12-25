/**
 * ============================================================================
 * EDITABLE PROJECTS DATA
 * ============================================================================
 * Each entry MUST be labelled honestly using one of these statuses:
 * - 'Completed'
 * - 'In Progress'
 * - 'Prototype'
 * - 'Academic Exercise'
 * - 'Concept'
 *
 * Do NOT label an idea or early concept as Completed. Add GitHub repository
 * URLs, demonstration video URLs, and real images as you build them.
 */

export const projectStatuses = [
  'All',
  'Concept',
  'Academic Exercise',
  'In Progress',
  'Prototype',
  'Completed',
];

export const projectCategories = [
  'All',
  'Healthcare Tech',
  'Embedded & IoT',
  'Digital Electronics & VHDL',
  'Robotics & Automation',
];

export const PROJECT_STATUS_STYLES = {
  Completed: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70',
  Prototype: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/70',
  'In Progress': 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70',
  'Academic Exercise': 'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800/70',
  Concept: 'bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
};

export const projects = [
  {
    id: 'healthconnect',
    slug: 'healthconnect',
    title: 'HealthConnect — Healthcare Technology Platform',
    category: 'Healthcare Tech',
    status: 'Concept',
    featured: true,
    shortDescription:
      'A digital healthcare platform concept connecting patients and doctors with structured medical records, appointment flows, AI-assisted doctor briefs, and emergency QR access.',
    image: '', // Add path like '/assets/projects/healthconnect.png' when available
    problemStatement:
      'Patients often manage fragmented prescriptions, lab reports, and consultation histories across paper folders and separate apps, making quick clinical review difficult during routine visits or emergencies.',
    proposedSolution:
      'A unified digital healthcare concept featuring structured patient and doctor profiles, organized health record management, appointment booking, video consultation workflows, AI-assisted pre-visit summaries for doctors, and an emergency QR summary card.',
    hardwareComponents: ['Smartphone / Web Client (Software-first concept)', 'QR Code access card concept'],
    softwareAndTech: ['React / Web Frontend (Planned)', 'Backend API & Database (Planned)', 'Document Storage (Planned)', 'AI Summarization Concept'],
    architectureSummary:
      'Patient Portal & Record Vault → Appointment / Consultation Layer → Optional AI Pre-Visit Brief Generator → Clinician Dashboard, with a scoped read-only Emergency QR flow.',
    myContribution:
      'Concept ideation, feature scoping, user journey planning, and documentation of core patient-doctor workflows. (Implementation status: Concept.)',
    challengesFaced:
      'Designing privacy-aware access control for sensitive health data and keeping emergency QR summaries useful without exposing private medical details unnecessarily.',
    resultsAndTesting:
      'Concept stage only — no deployed clinical system or user testing results are claimed at this time.',
    futureImprovements: [
      'Build an interactive frontend prototype using synthetic demo patient records.',
      'Research healthcare data privacy, encryption, and consent standards.',
      'Validate workflow usability with structured user feedback before backend development.',
    ],
    githubUrl: '',
    demoVideoUrl: '',
  },
  {
    id: 'smart-waste-segregation',
    slug: 'smart-waste-segregation-system',
    title: 'Smart Waste Segregation System',
    category: 'Embedded & IoT',
    status: 'Concept',
    featured: true,
    shortDescription:
      'An embedded waste detection and automated sorting concept using sensors and servo-driven diversion into separate waste collection compartments.',
    image: '',
    problemStatement:
      'Manual waste sorting at the source is inconsistent and time-consuming, reducing recycling efficiency and increasing contamination across wet, dry, and metallic waste streams.',
    proposedSolution:
      'An automated bin concept that detects incoming waste items using appropriate sensors, classifies category signals inside a microcontroller, and routes items via servo-actuated flaps into dedicated compartments.',
    hardwareComponents: [
      'Microcontroller (Arduino / ESP32 candidate)',
      'Inductive / Metal detection sensor (concept)',
      'Moisture / Capacitance sensor (concept)',
      'IR / Ultrasonic presence sensor (concept)',
      'Servo motor(s) for mechanical diversion',
      'Separate waste collection compartments',
    ],
    softwareAndTech: ['Embedded C / Arduino C++ (Planned)', 'PWM Servo Control', 'Sensor Threshold Calibration', 'Optional Computer Vision Upgrade (Future)'],
    architectureSummary:
      'Presence Sensor Trigger → Multi-Sensor Readout (Moisture / Metal) → Microcontroller Classification Logic → PWM Servo Diverter → Compartment Drop & Reset.',
    myContribution:
      'Conceptual system definition, component shortlisting, and sorting logic planning. (Status: Concept — awaiting hardware build and calibration.)',
    challengesFaced:
      'Real-world waste varies widely in moisture, shape, and mixed materials; reliable classification requires physical testing and careful mechanical chute geometry.',
    resultsAndTesting:
      'Concept stage — hardware assembly and accuracy testing have not yet been performed.',
    futureImprovements: [
      'Assemble a benchtop prototype and record sensor response ranges.',
      'Add fill-level ultrasonic monitoring with basic alert indicators.',
      'Explore lightweight edge vision classification as a future enhancement.',
    ],
    githubUrl: '',
    demoVideoUrl: '',
  },
  {
    id: 'digital-electronics-vhdl',
    slug: 'digital-electronics-vhdl-modules',
    title: 'Digital Electronics & VHDL Modules',
    category: 'Digital Electronics & VHDL',
    status: 'Academic Exercise',
    featured: true,
    shortDescription:
      'Structured coursework and simulation practice covering combinational and sequential digital logic circuits implemented in VHDL.',
    image: '',
    problemStatement:
      'Understanding digital system design requires translating truth tables and Boolean equations into clean, synthesizable hardware description code and verifying waveforms.',
    proposedSolution:
      'Modular VHDL implementations and truth-table/waveform verification exercises for foundational digital building blocks including adders, multiplexers, code converters, and sequential circuits.',
    hardwareComponents: ['Simulation-first (FPGA target optional in future labs)'],
    softwareAndTech: ['VHDL', 'Xilinx Vivado (Learning)', 'Digital Logic Design', 'Truth Table & K-Map Verification'],
    architectureSummary:
      'Entity Port Declaration → Behavioral / Dataflow Architecture → Testbench Stimulus → Waveform Verification (Modules: Half Adder, Full Adder, Multiplexers, Binary-to-Gray Converter, Sequential Logic).',
    myContribution:
      'Academic practice writing, reviewing, and documenting combinational and sequential VHDL logic modules.',
    challengesFaced:
      'Distinguishing concurrent signal assignment semantics in hardware description languages from sequential software execution.',
    resultsAndTesting:
      'Academic exercise series. Upload verified waveform screenshots and testbench code to GitHub to link evidence here.',
    futureImprovements: [
      'Publish clean VHDL source files and testbenches in a dedicated GitHub repository.',
      'Add timing diagram screenshots for each verified module.',
      'Extend practice to finite state machines (FSMs) and counters.',
    ],
    githubUrl: '',
    demoVideoUrl: '',
  },
  {
    id: 'embedded-iot-exploration',
    slug: 'embedded-systems-iot-lab',
    title: 'Embedded Systems & IoT Exploration',
    category: 'Embedded & IoT',
    status: 'In Progress',
    featured: false,
    shortDescription:
      'Ongoing hands-on learning series covering Arduino, ESP32, sensor monitoring, wireless communication concepts, and basic automation workflows.',
    image: '',
    problemStatement:
      'Moving from classroom theory to reliable embedded engineering requires incremental practice with GPIOs, sensors, timing, serial debugging, and wireless data transfer.',
    proposedSolution:
      'A modular learning log of small, documented breadboard experiments progressing from digital I/O and sensor reading toward wireless ESP32 telemetry.',
    hardwareComponents: ['Arduino (Practice platform)', 'ESP32 (Exploration)', 'Basic Sensors & Actuators', 'Breadboard & Jumper Wires'],
    softwareAndTech: ['Embedded C', 'UART Serial Monitor', 'Wi-Fi / IoT Concepts', 'PWM & ADC Basics'],
    architectureSummary:
      'Input Sensor / Switch → Microcontroller ADC/GPIO → Firmware Processing → Actuator Output / Serial or Wireless Telemetry.',
    myContribution:
      'Self-directed learning, experiment planning, and gradual documentation as individual mini-builds are completed.',
    challengesFaced:
      'Debugging noisy sensor readings, understanding datasheet electrical limits, and structuring non-blocking firmware code.',
    resultsAndTesting:
      'In progress — individual mini-experiments will be documented and linked here once verified.',
    futureImprovements: [
      'Document each completed mini-experiment with wiring diagrams and pin tables.',
      'Progress into SPI and I2C peripheral interfacing without heavy wrapper libraries.',
      'Transition select exercises to STM32 bare-metal or FreeRTOS.',
    ],
    githubUrl: '',
    demoVideoUrl: '',
  },
  {
    id: 'robotics-automation-concepts',
    slug: 'robotics-and-automation-concepts',
    title: 'Robotics & Automation Concepts',
    category: 'Robotics & Automation',
    status: 'Concept',
    featured: false,
    shortDescription:
      'Exploratory concepts for sensor-based mobile robots and compact automated systems bridging ECE hardware with control logic.',
    image: '',
    problemStatement:
      'Understanding robotics requires integrating mechanical layout, power distribution, motor drivers, sensors, and embedded decision loops into a single cohesive platform.',
    proposedSolution:
      'Conceptual study and modular design planning for sensor-guided mobile robotics and closed-loop automation prototypes.',
    hardwareComponents: ['Microcontroller candidate', 'Motor Driver module (concept)', 'DC/Servo Motors (concept)', 'Proximity / Line Sensors (concept)'],
    softwareAndTech: ['Embedded C', 'PWM Control', 'Sensor Fusion Basics (Planned)', 'Fusion 360 Enclosure Concepts'],
    architectureSummary:
      'Environment Sensors → Control Microcontroller → Decision / PID Logic (Planned) → Motor Driver → Actuators & Feedback.',
    myContribution:
      'Early-stage conceptual study and architecture planning aligned with long-term robotics learning goals.',
    challengesFaced:
      'Balancing power requirements, chassis weight, sensor noise, and reliable motor control within student lab budgets.',
    resultsAndTesting:
      'Concept stage — no completed physical robot is claimed at this time.',
    futureImprovements: [
      'Build a simple obstacle-avoiding or line-following baseline robot to test fundamentals.',
      'Design a clean chassis layout in Fusion 360.',
      'Document bill of materials, wiring schematics, and test logs.',
    ],
    githubUrl: '',
    demoVideoUrl: '',
  },
];
