import { useState } from 'react';
import { roadmapStages } from '../data/roadmap';
import { StatusBadge } from '../components/ui/Badge';
import { usePageTitle } from '../hooks/usePageTitle';

const FILTERS = ['All', 'Planned', 'Learning', 'Practicing', 'Completed'];

export function RoadmapPage() {
  usePageTitle(
    'Career Roadmap',
    'Five-stage ECE learning progression from core fundamentals to embedded systems, AI/IoT, GATE ECE, and internship readiness.'
  );
  const [statusFilter, setStatusFilter] = useState('All');

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <div>
        <span className="font-mono text-xs uppercase tracking-wider text-teal-700 dark:text-teal-400">
          Structured Progression
        </span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900 dark:text-white">
          Career &amp; Learning Roadmap
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
          Five clear stages connecting classroom ECE foundations with embedded engineering, interdisciplinary specialisation, and professional preparation. Update statuses in{' '}
          <code className="font-mono text-teal-700 dark:text-teal-400">src/data/roadmap.js</code>.
        </p>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setStatusFilter(f)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              statusFilter === f
                ? 'bg-navy-900 text-white border-navy-900 dark:bg-teal-600 dark:border-teal-600'
                : 'bg-white dark:bg-navy-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-teal-500'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Vertical Stages */}
      <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-200 dark:border-slate-800 space-y-8">
        {roadmapStages.map((stage) => {
          const milestones =
            statusFilter === 'All'
              ? stage.milestones
              : stage.milestones.filter((m) => m.status === statusFilter);

          if (milestones.length === 0) return null;

          return (
            <section
              key={stage.id}
              className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 sm:p-8 shadow-subtle space-y-5"
            >
              <span
                className="absolute -left-[33px] sm:-left-[41px] top-8 w-4 h-4 rounded-full bg-teal-600 border-4 border-slate-50 dark:border-navy-950"
                aria-hidden="true"
              />

              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-teal-700 dark:text-teal-400">
                    {stage.stage} • {stage.timeframe}
                  </span>
                  <h2 className="mt-1 text-2xl font-bold text-navy-900 dark:text-white">
                    {stage.title}
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    {stage.subtitle}
                  </p>
                </div>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {stage.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {milestones.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-navy-950/60"
                  >
                    <span className="text-sm font-medium text-navy-900 dark:text-slate-100">
                      {m.name}
                    </span>
                    <StatusBadge status={m.status} size="xs" />
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
