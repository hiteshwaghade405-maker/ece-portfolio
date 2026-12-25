import { Calendar, ExternalLink, Info, MapPin, Users } from 'lucide-react';
import { experience } from '../data/experience';
import { usePageTitle } from '../hooks/usePageTitle';

export function ExperiencePage() {
  usePageTitle(
    'Experience & Activities',
    'Student technical forums, clubs, collaborations, workshops, and extracurricular activities.'
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <div>
        <span className="font-mono text-xs uppercase tracking-wider text-teal-700 dark:text-teal-400">
          Leadership &amp; Community
        </span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900 dark:text-white">
          Experience &amp; Activities
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
          Student organizations, technical forums, workshops, and collaborations. Responsibilities are left blank until verified by you.
        </p>
      </div>

      <div className="space-y-6">
        {experience.map((item) => (
          <article
            key={item.id}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 sm:p-8 shadow-subtle space-y-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-400 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-teal-700 dark:text-teal-400">
                    {item.type}
                  </span>
                  <h2 className="text-xl font-bold text-navy-900 dark:text-white">
                    {item.organization}
                  </h2>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    {item.role}
                  </p>
                </div>
              </div>

              <span className="self-start text-xs font-medium px-2.5 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-800 dark:text-teal-300">
                {item.status}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {item.period}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                {item.location}
              </span>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {item.description}
            </p>

            {item.responsibilities && item.responsibilities.length > 0 ? (
              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  Key Responsibilities &amp; Contributions
                </h3>
                <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 list-disc pl-5">
                  {item.responsibilities.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-50 dark:bg-navy-950/70 border border-dashed border-slate-300 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400">
                <Info className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <span>{item.note || 'Add verified responsibilities in src/data/experience.js.'}</span>
              </div>
            )}

            {item.evidenceLinks && item.evidenceLinks.length > 0 && (
              <div className="flex flex-wrap gap-3 pt-2">
                {item.evidenceLinks.map((ev) => (
                  <a
                    key={ev.url}
                    href={ev.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline"
                  >
                    <span>{ev.label}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>

      <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-6 text-center text-xs text-slate-500 dark:text-slate-400">
        Add workshops, hackathons, volunteering, or future internships inside{' '}
        <code className="font-mono text-teal-700 dark:text-teal-400">src/data/experience.js</code>.
      </div>
    </div>
  );
}
