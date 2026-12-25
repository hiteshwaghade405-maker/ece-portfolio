import { GraduationCap, MapPin, BookOpen, Info } from 'lucide-react';
import { education } from '../data/education';
import { StatusBadge } from '../components/ui/Badge';
import { usePageTitle } from '../hooks/usePageTitle';

export function EducationPage() {
  usePageTitle('Education', 'Academic timeline covering ECE at KITS Ramtek, First-Year CGPA, Class 12 (PCMB), and Class 10.');

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <div>
        <span className="font-mono text-xs uppercase tracking-wider text-teal-700 dark:text-teal-400">
          Academic Background
        </span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900 dark:text-white">
          Education Timeline
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
          Verified and editable academic records. Current semester results remain intentionally blank until official marksheets are released.
        </p>
      </div>

      {/* Info Notice */}
      <div className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 text-xs text-slate-600 dark:text-slate-400">
        <Info className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
        <span>
          Update your official degree title (B.Tech or B.E.), school names, and future semester SGPAs inside{' '}
          <code className="font-mono text-teal-700 dark:text-teal-400">src/data/education.js</code>.
        </span>
      </div>

      {/* Education Timeline */}
      <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-200 dark:border-slate-800 space-y-8">
        {education.map((entry) => (
          <article
            key={entry.id}
            className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 sm:p-8 shadow-subtle space-y-5"
          >
            <span
              className="absolute -left-[33px] sm:-left-[41px] top-7 w-4 h-4 rounded-full bg-navy-900 dark:bg-teal-500 border-4 border-slate-50 dark:border-navy-950"
              aria-hidden="true"
            />

            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="font-mono text-xs text-teal-700 dark:text-teal-400 font-medium">
                    {entry.level}
                  </span>
                  <StatusBadge
                    status={entry.status === 'Completed' ? 'Completed' : 'Practicing'}
                    size="xs"
                  />
                </div>
                <h2 className="text-xl font-bold text-navy-900 dark:text-white">
                  {entry.branch}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                  {entry.degree}
                </p>
              </div>

              {entry.highlightValue && (
                <div className="shrink-0 rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50 dark:bg-teal-950/60 px-4 py-2.5 text-left sm:text-right">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-teal-700 dark:text-teal-300">
                    {entry.highlightLabel}
                  </div>
                  <div className="text-2xl font-extrabold font-mono text-navy-900 dark:text-white">
                    {entry.highlightValue}
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-slate-400" />
                {entry.institution}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-slate-400" />
                {entry.location}
              </span>
            </div>

            {entry.notes.length > 0 && (
              <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 list-disc pl-5">
                {entry.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            )}

            {/* Editable Semester Table */}
            {entry.semesters && entry.semesters.length > 0 && (
              <div className="pt-2">
                <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  Semester-wise SGPA (Editable Slots)
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {entry.semesters.map((sem) => (
                    <div
                      key={sem.semester}
                      className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-navy-950/60"
                    >
                      <div className="text-xs font-semibold text-navy-900 dark:text-white">
                        {sem.semester}
                      </div>
                      <div className="mt-1 font-mono text-sm font-bold text-slate-500 dark:text-slate-400">
                        {sem.sgpa !== null ? sem.sgpa : '—'}
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{sem.status}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Focus Subjects */}
            {entry.focusSubjects && entry.focusSubjects.length > 0 && (
              <div className="pt-2">
                <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Key Subjects / Focus Areas</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {entry.focusSubjects.map((sub) => (
                    <span
                      key={sub}
                      className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
