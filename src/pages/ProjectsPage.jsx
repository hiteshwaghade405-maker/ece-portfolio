import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, FolderGit2, Info, Search } from 'lucide-react';
import {
  projectCategories,
  projects,
  PROJECT_STATUS_STYLES,
  projectStatuses,
} from '../data/projects';
import { usePageTitle } from '../hooks/usePageTitle';

export function ProjectsPage() {
  usePageTitle(
    'Projects',
    'Engineering projects, VHDL academic exercises, ongoing embedded explorations, and documented system concepts.'
  );

  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const okCat = category === 'All' || p.category === category;
      const okStat = status === 'All' || p.status === status;
      const okQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.softwareAndTech.some((t) => t.toLowerCase().includes(q));
      return okCat && okStat && okQ;
    });
  }, [category, status, query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <div>
        <span className="font-mono text-xs uppercase tracking-wider text-teal-700 dark:text-teal-400">
          Project Showcase
        </span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900 dark:text-white">
          Engineering Projects &amp; Concepts
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
          Documenting hardware, software, VHDL, and robotics work with strict honesty. Concepts and exercises are clearly distinguished from completed builds.
        </p>
      </div>

      {/* Transparency Note */}
      <div className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 text-xs text-slate-600 dark:text-slate-400">
        <Info className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
        <span>
          Update statuses, add GitHub repository URLs, demo videos, and project photos anytime inside{' '}
          <code className="font-mono text-teal-700 dark:text-teal-400">src/data/projects.js</code>.
        </span>
      </div>

      {/* Filter Bar */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-5 shadow-subtle space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, technologies, or categories..."
              className="w-full pl-9 pr-4 py-2 rounded-xl text-sm bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-teal-600 dark:focus:border-teal-400"
            />
          </div>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            aria-label="Filter projects by status"
            className="px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-700 text-navy-900 dark:text-slate-100 focus:outline-none focus:border-teal-600"
          >
            {projectStatuses.map((s) => (
              <option key={s} value={s}>
                Status: {s}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-2">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                category === cat
                  ? 'bg-navy-900 text-white border-navy-900 dark:bg-teal-600 dark:border-teal-600'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-teal-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Project Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-12 text-center text-sm text-slate-500 dark:text-slate-400">
          No projects match the current filters. Try switching status or category back to "All".
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.slug}`}
              className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 overflow-hidden shadow-subtle hover:shadow-card hover:border-teal-500/70 transition-all flex flex-col"
            >
              {/* Thumbnail / Technical Placeholder */}
              <div className="h-40 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-navy-950/70 bg-line-grid flex items-center justify-center p-4 overflow-hidden">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center">
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center mx-auto text-teal-700 dark:text-teal-400 mb-2">
                      <FolderGit2 className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {project.category}
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${
                        PROJECT_STATUS_STYLES[project.status] || PROJECT_STATUS_STYLES.Concept
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-navy-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-400 leading-snug">
                    {project.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.softwareAndTech.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-teal-700 dark:text-teal-400">
                    <span>Open full documentation</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
