/**
 * ============================================================================
 * EDITABLE CAREER ROADMAP DATA
 * ============================================================================
 * Five structured stages tracking progression from core ECE fundamentals to
 * professional readiness. Update milestone statuses honestly as you progress:
 * - 'Planned'
 * - 'Learning'
 * - 'Practicing'
 * - 'Completed'
 */

export const roadmapStages = [
  {
    id: 'stage-1',
    stage: 'Stage 01',
    title: 'Fundamentals',
    subtitle: 'Core programming, electronics theory, and mathematical grounding',
    timeframe: 'Foundation Phase',
    description:
      'Building strong analytical and engineering basics required before moving into hardware-software integration.',
    milestones: [
      { id: 'r1-c', name: 'C Programming', status: 'Learning' },
      { id: 'r1-py', name: 'Python Basics', status: 'Learning' },
      { id: 'r1-de', name: 'Digital Electronics', status: 'Practicing' },
      { id: 'r1-ae', name: 'Analog Electronics', status: 'Learning' },
      { id: 'r1-dsa', name: 'Data Structures', status: 'Learning' },
      { id: 'r1-math', name: 'Basic Mathematics', status: 'Practicing' },
    ],
  },
  {
    id: 'stage-2',
    stage: 'Stage 02',
    title: 'Embedded Systems',
    subtitle: 'Microcontrollers, firmware basics, sensors, and actuation',
    timeframe: 'Current Focus',
    description:
      'Translating circuit and C fundamentals into working microcontroller experiments and documented mini-builds.',
    milestones: [
      { id: 'r2-ec', name: 'Embedded C', status: 'Learning' },
      { id: 'r2-mcu', name: 'Microcontrollers', status: 'Learning' },
      { id: 'r2-ard', name: 'Arduino', status: 'Practicing' },
      { id: 'r2-esp', name: 'ESP32', status: 'Learning' },
      { id: 'r2-stm', name: 'STM32', status: 'Planned' },
      { id: 'r2-sa', name: 'Sensors and Actuators', status: 'Learning' },
    ],
  },
  {
    id: 'stage-3',
    stage: 'Stage 03',
    title: 'Advanced Embedded Development',
    subtitle: 'Communication protocols, real-time systems, debugging, and PCB layout',
    timeframe: 'Next Phase',
    description:
      'Moving beyond beginner libraries toward industry-standard peripherals, datasheets, real-time scheduling, and custom hardware.',
    milestones: [
      { id: 'r3-uart', name: 'UART, SPI and I2C', status: 'Learning' },
      { id: 'r3-can', name: 'CAN Protocol', status: 'Planned' },
      { id: 'r3-int', name: 'Interrupts and Timers', status: 'Planned' },
      { id: 'r3-rtos', name: 'RTOS (FreeRTOS)', status: 'Planned' },
      { id: 'r3-dbg', name: 'Hardware & Firmware Debugging', status: 'Planned' },
      { id: 'r3-ds', name: 'Datasheet Reading', status: 'Learning' },
      { id: 'r3-pcb', name: 'PCB Design', status: 'Planned' },
    ],
  },
  {
    id: 'stage-4',
    stage: 'Stage 04',
    title: 'Advanced Specialisation',
    subtitle: 'Interdisciplinary tracks aligning electronics with intelligent systems',
    timeframe: 'Exploration & Depth',
    description:
      'Selecting focus domains for deeper projects, research reading, and technical differentiation.',
    milestones: [
      { id: 'r4-aie', name: 'AI and Embedded Systems', status: 'Planned' },
      { id: 'r4-iot', name: 'Internet of Things (IoT)', status: 'Learning' },
      { id: 'r4-rob', name: 'Robotics', status: 'Learning' },
      { id: 'r4-vlsi', name: 'VLSI', status: 'Planned' },
      { id: 'r4-edge', name: 'Edge Computing', status: 'Planned' },
    ],
  },
  {
    id: 'stage-5',
    stage: 'Stage 05',
    title: 'Professional Preparation',
    subtitle: 'Portfolio credibility, technical readiness, internships, and exams',
    timeframe: 'Career Readiness',
    description:
      'Turning learning and projects into verifiable proof for recruiters, internships, GATE ECE, and future engineering roles.',
    milestones: [
      { id: 'r5-proj', name: 'Technical Projects', status: 'Learning' },
      { id: 'r5-gh', name: 'GitHub Portfolio', status: 'Learning' },
      { id: 'r5-res', name: 'Resume', status: 'Practicing' },
      { id: 'r5-li', name: 'LinkedIn', status: 'Practicing' },
      { id: 'r5-apt', name: 'Aptitude', status: 'Planned' },
      { id: 'r5-int', name: 'Interview Preparation', status: 'Learning' },
      { id: 'r5-gate', name: 'GATE ECE', status: 'Planned' },
      { id: 'r5-intern', name: 'Internship Applications', status: 'Planned' },
    ],
  },
];
