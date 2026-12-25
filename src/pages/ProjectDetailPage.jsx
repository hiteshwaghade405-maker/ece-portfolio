import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Cpu,
  ExternalLink,
  GitBranch,
  Layers,
  PlayCircle,
  Wrench,
} from 'lucide-react';
import { projects, PROJECT_STATUS_STYLES } from '../data/projects';
import { usePageTitle } from '../hooks/usePageTitle';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  usePageTitle(
    project ? project.title : 'Project Not Found',
    project ? project.shortDescription : 'Project documentation page'
  );

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="text-2xl font-bold text-navy-900 dark:text-white">Project not found</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          The requested project documentation page could not be located.
        </p>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-navy-900 text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <Link
        to="/projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-teal-700 dark:hover:text-teal-400"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to all projects</span>
      </Link>

      {/* Header */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
            {project.category}
          </span>
          <span
            className={`text-xs font-medium px-2.5 py-0.5 rounded-full border ${
              PROJECT_STATUS_STYLES[project.status] || PROJECT_STATUS_STYLES.Concept
            }`}
          >
            {project.status}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900 dark:text-white">
          {project.title}
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          {project.shortDescription}
        </p>

        {/* Repository & Demo Links */}
        <div className="flex flex-wrap gap-3 pt-2">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors"
            >
              <GitBranch className="w-4 h-4" />
              <span>GitHub Repository</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-500 dark:text-slate-400">
              <GitBranch className="w-3.5 h-3.5" />
              <span>GitHub URL pending (edit src/data/projects.js)</span>
            </span>
          )}

          {project.demoVideoUrl ? (
            <a
              href={project.demoVideoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-teal-600 text-teal-700 dark:text-teal-300 text-sm font-semibold"
            >
              <PlayCircle className="w-4 h-4" />
              <span>Watch Demo Video</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-500 dark:text-slate-400">
              <PlayCircle className="w-3.5 h-3.5" />
              <span>Demo video not yet uploaded</span>
            </span>
          )}
        </div>
      </header>

      {/* Media / Architecture Diagram Strip */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 shadow-subtle space-y-3">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-teal-700 dark:text-teal-400">
          <Layers className="w-4 h-4" />
          <span>System Architecture</span>
        </div>
        <p className="font-mono text-xs sm:text-sm text-navy-900 dark:text-slate-200 bg-slate-50 dark:bg-navy-950 p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 leading-relaxed">
          {project.architectureSummary}
        </p>
      </div>

      {/* Problem & Solution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 shadow-subtle space-y-2">
          <h2 className="text-sm font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Problem Statement
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {project.problemStatement}
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 shadow-subtle space-y-2">
          <h2 className="text-sm font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Proposed Solution
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {project.proposedSolution}
          </p>
        </section>
      </div>

      {/* Hardware & Software */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 shadow-subtle space-y-3">
          <h2 className="flex items-center gap-2 text-sm font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <Cpu className="w-4 h-4 text-teal-600" />
            <span>Hardware Components</span>
          </h2>
          <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 list-disc pl-5">
            {project.hardwareComponents.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 shadow-subtle space-y-3">
          <h2 className="flex items-center gap-2 text-sm font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <Wrench className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>Software &amp; Technologies</span>
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.softwareAndTech.map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      </div>

      {/* Contribution, Challenges, Testing */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 shadow-subtle space-y-2">
          <h2 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            My Contribution
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {project.myContribution}
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 shadow-subtle space-y-2">
          <h2 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Challenges Faced
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {project.challengesFaced}
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 shadow-subtle space-y-2">
          <h2 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Results &amp; Testing
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {project.resultsAndTesting}
          </p>
        </section>
      </div>

      {/* Future Improvements */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 shadow-subtle space-y-3">
        <h2 className="text-sm font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Future Improvements
        </h2>
        <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 list-disc pl-5">
          {project.futureImprovements.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </article>
  );
}
