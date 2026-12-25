import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Cpu,
  Download,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  MapPin,
  MessageSquare,
  Network,
  Sparkles,
  Target,
} from 'lucide-react';
import { profile } from '../data/profile';
import { getActiveSocialLinks } from '../data/socialLinks';
import { projects, PROJECT_STATUS_STYLES } from '../data/projects';
import { roadmapStages } from '../data/roadmap';
import { getAllTechnicalSkills, softSkills, businessSkills } from '../data/skills';
import { SectionHeader } from '../components/ui/SectionHeader';
import { usePageTitle } from '../hooks/usePageTitle';

const PILLARS = [
  {
    icon: Cpu,
    title: 'Technical Skills',
    description: 'C, Python, Embedded C, Digital & Analog Electronics, VHDL, Arduino, ESP32, and STM32 path.',
    to: '/skills?tab=technical',
  },
  {
    icon: MessageSquare,
    title: 'Communication Skills',
    description: 'Spoken English, public speaking, technical writing, teamwork, and professional clarity.',
    to: '/skills?tab=soft',
  },
  {
    icon: Briefcase,
    title: 'Business Skills',
    description: 'Sales, marketing, financial literacy, banking basics, negotiation, and personal branding.',
    to: '/skills?tab=business',
  },
  {
    icon: FolderGit2,
    title: 'Authentic Projects',
    description: 'Clearly labelled concepts, academic VHDL exercises, and ongoing embedded explorations.',
    to: '/projects',
  },
];

const PREVIEW_BRANCHES = [
  { label: 'Technical Skills', icon: Cpu, pos: 'top-4 left-4' },
  { label: 'Communication', icon: MessageSquare, pos: 'top-4 right-4' },
  { label: 'Business Skills', icon: Briefcase, pos: 'top-1/2 -translate-y-1/2 left-2 hidden sm:flex' },
  { label: 'Projects', icon: FolderGit2, pos: 'top-1/2 -translate-y-1/2 right-2 hidden sm:flex' },
  { label: 'Education', icon: GraduationCap, pos: 'bottom-4 left-4' },
  { label: 'Career Goals', icon: Target, pos: 'bottom-4 right-4' },
  { label: 'Certificates', icon: Award, pos: 'bottom-14 left-1/4 hidden md:flex' },
  { label: 'Hobbies', icon: Sparkles, pos: 'bottom-14 right-1/4 hidden md:flex' },
];

export function HomePage() {
  usePageTitle(null, profile.intro);
  const activeSocials = getActiveSocialLinks();
  const featuredProjects = projects.filter((p) => p.featured);
  const totalTech = getAllTechnicalSkills().length;

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-950 bg-dot-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 space-y-6"
            >
              {profile.availability.show && (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-xs font-medium text-teal-800 dark:text-teal-300">
                  <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse-slow" aria-hidden="true" />
                  <span>{profile.availability.label}</span>
                </div>
              )}

              <div>
                <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-navy-900 dark:text-white leading-[1.08]">
                  {profile.fullName}
                </h1>
                <p className="mt-3 text-lg sm:text-xl font-medium text-teal-700 dark:text-teal-400">
                  {profile.title}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  {profile.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-slate-400" />
                  {profile.academicYear} • KITS Ramtek
                </span>
              </div>

              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                {profile.intro}
              </p>

              {/* Main interests tags */}
              <div className="flex flex-wrap gap-2">
                {profile.interests.map((interest) => (
                  <span
                    key={interest}
                    className="font-mono text-xs px-2.5 py-1 rounded-md bg-slate-100 dark:bg-navy-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                  >
                    {interest}
                  </span>
                ))}
              </div>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/network"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-navy-900 text-white hover:bg-navy-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-sm font-semibold shadow-card transition-colors"
                >
                  <Network className="w-4 h-4" />
                  <span>Explore My Portfolio</span>
                </Link>

                {profile.resume.fileUrl ? (
                  <a
                    href={profile.resume.fileUrl}
                    download={profile.resume.fileName}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-navy-900 dark:text-slate-100 hover:border-teal-600 dark:hover:border-teal-400 text-sm font-semibold transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Resume</span>
                  </a>
                ) : (
                  <Link
                    to="/resume"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-navy-900 dark:text-slate-100 hover:border-teal-600 dark:hover:border-teal-400 text-sm font-semibold transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Resume</span>
                  </Link>
                )}
              </div>

              {/* Verified Social Links (only shown when real URLs are configured) */}
              {activeSocials.length > 0 ? (
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {activeSocials.map((link) => (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
                    >
                      <span>{link.platform}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Social links hidden until you add verified URLs in{' '}
                  <code className="font-mono text-teal-700 dark:text-teal-400">
                    src/data/socialLinks.js
                  </code>
                  .
                </p>
              )}
            </motion.div>

            {/* Right Profile Card / Monogram Placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 sm:p-8 shadow-elevated space-y-6">
                <div className="aspect-[4/3] rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-navy-950/70 flex flex-col items-center justify-center overflow-hidden text-center p-6">
                  {profile.profileImage ? (
                    <img
                      src={profile.profileImage}
                      alt={profile.profileImageAlt}
                      className="w-full h-full object-cover rounded-xl"
                    />
                  ) : (
                    <>
                      <div className="w-20 h-20 rounded-2xl bg-navy-900 dark:bg-teal-600 text-white font-mono text-2xl font-bold flex items-center justify-center border border-teal-500/40 shadow-card mb-4">
                        {profile.monogram}
                      </div>
                      <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Profile Photo Placeholder
                      </span>
                      <span className="mt-1 text-[11px] text-slate-400 dark:text-slate-500">
                        Set <code className="font-mono">profileImage</code> in src/data/profile.js
                      </span>
                    </>
                  )}
                </div>

                {/* Honest portfolio snapshot counts */}
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-navy-950/70 border border-slate-200/70 dark:border-slate-800">
                    <div className="font-mono text-lg font-bold text-navy-900 dark:text-white">
                      {totalTech}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Tech Topics
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-navy-950/70 border border-slate-200/70 dark:border-slate-800">
                    <div className="font-mono text-lg font-bold text-navy-900 dark:text-white">
                      {softSkills.length + businessSkills.length}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Soft &amp; Biz
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-navy-950/70 border border-slate-200/70 dark:border-slate-800">
                    <div className="font-mono text-lg font-bold text-navy-900 dark:text-white">
                      8.37
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      1st Yr CGPA
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE SKILL NETWORK SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeader
          eyebrow="01 / Signature Feature"
          title="Interactive Digital Identity Network"
          description="Explore how my engineering fundamentals, communication skills, business awareness, projects, education, and career goals connect inside a single interactive map."
          action={
            <Link
              to="/network"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-700 text-white hover:bg-teal-600 text-sm font-semibold transition-colors"
            >
              <span>Launch Full Network</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          }
        />

        <Link
          to="/network"
          className="group block relative h-80 sm:h-96 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 bg-line-grid overflow-hidden shadow-card hover:border-teal-500/70 transition-colors"
        >
          {/* Decorative connecting lines */}
          <svg
            className="absolute inset-0 w-full h-full opacity-35 dark:opacity-25 pointer-events-none"
            aria-hidden="true"
          >
            <line x1="50%" y1="50%" x2="15%" y2="18%" stroke="#0f766e" strokeWidth="1.5" strokeDasharray="5 5" />
            <line x1="50%" y1="50%" x2="85%" y2="18%" stroke="#1d4ed8" strokeWidth="1.5" strokeDasharray="5 5" />
            <line x1="50%" y1="50%" x2="12%" y2="50%" stroke="#334155" strokeWidth="1.5" strokeDasharray="5 5" />
            <line x1="50%" y1="50%" x2="88%" y2="50%" stroke="#0369a1" strokeWidth="1.5" strokeDasharray="5 5" />
            <line x1="50%" y1="50%" x2="15%" y2="82%" stroke="#0f172a" strokeWidth="1.5" strokeDasharray="5 5" />
            <line x1="50%" y1="50%" x2="85%" y2="82%" stroke="#4338ca" strokeWidth="1.5" strokeDasharray="5 5" />
          </svg>

          {/* Outer branch preview pills */}
          {PREVIEW_BRANCHES.map((branch) => {
            const Icon = branch.icon;
            return (
              <div
                key={branch.label}
                className={`absolute ${branch.pos} flex items-center gap-2 px-3 py-2 rounded-xl bg-white dark:bg-navy-950 border border-slate-200 dark:border-slate-700 shadow-subtle text-xs font-semibold text-navy-900 dark:text-slate-100`}
              >
                <Icon className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                <span>{branch.label}</span>
              </div>
            );
          })}

          {/* Central Node Preview */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
            <div className="px-7 py-5 rounded-2xl bg-navy-900 text-white border-2 border-teal-500 shadow-elevated text-center group-hover:scale-[1.03] transition-transform">
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-teal-300">
                Interactive Graph
              </div>
              <div className="text-base sm:text-lg font-bold mt-1">MY DIGITAL IDENTITY</div>
              <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-teal-300 font-medium">
                <span>Click to pan, zoom &amp; explore 8 branches</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        </Link>
      </section>

      {/* CORE PILLARS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <SectionHeader
          eyebrow="02 / Capabilities"
          title="Developing Across Engineering & Beyond"
          description="A balanced engineering identity built across hardware, software, clear communication, and business understanding."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Link
                key={pillar.title}
                to={pillar.to}
                className="group p-6 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 hover:border-teal-500/70 shadow-subtle hover:shadow-card transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-teal-700 dark:text-teal-400 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-navy-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {pillar.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeader
          eyebrow="03 / Portfolio Work"
          title="Projects, Exercises & Concepts"
          description="Every entry is honestly labelled as a concept, academic exercise, ongoing exploration, or completed build."
          action={
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 dark:text-teal-400 hover:underline"
            >
              <span>View all projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.slug}`}
              className="group flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 hover:border-teal-500/70 shadow-subtle hover:shadow-card transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {project.category}
                  </span>
                  <span
                    className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${
                      PROJECT_STATUS_STYLES[project.status] || PROJECT_STATUS_STYLES.Concept
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-navy-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors leading-snug">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {project.shortDescription}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-teal-700 dark:text-teal-400">
                <span>Inspect documentation</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ROADMAP SNAPSHOT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 sm:p-10 shadow-subtle">
          <SectionHeader
            eyebrow="04 / Direction"
            title="Five-Stage Career Roadmap"
            description="Structured progression from core ECE fundamentals to internships, GATE ECE, and embedded/AI specialisation."
            action={
              <Link
                to="/roadmap"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-navy-900 dark:text-white hover:border-teal-500 transition-colors"
              >
                <span>Explore Full Roadmap</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {roadmapStages.map((stage) => (
              <div
                key={stage.id}
                className="p-4 rounded-xl bg-slate-50 dark:bg-navy-950/70 border border-slate-200/80 dark:border-slate-800"
              >
                <span className="font-mono text-[10px] uppercase tracking-wider text-teal-700 dark:text-teal-400">
                  {stage.stage}
                </span>
                <h3 className="mt-1 text-sm font-bold text-navy-900 dark:text-white">
                  {stage.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {stage.timeframe} • {stage.milestones.length} milestones
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
