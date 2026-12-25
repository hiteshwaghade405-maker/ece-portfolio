import { Download, FileText, Info, Play, Printer } from 'lucide-react';
import { profile } from '../data/profile';
import { education } from '../data/education';
import { experience } from '../data/experience';
import { projects } from '../data/projects';
import { technicalSkillGroups } from '../data/skills';
import { usePageTitle } from '../hooks/usePageTitle';

export function ResumePage() {
  usePageTitle('Resume & Introduction Video', 'Downloadable resume PDF slot, print-ready online summary built from portfolio data, and introduction video placeholder.');

  const hasPdf = Boolean(profile.resume.fileUrl);
  const hasVideo = Boolean(profile.introVideo.videoUrl);
  const isEmbedVideo =
    hasVideo &&
    (profile.introVideo.videoUrl.includes('youtube.com') ||
      profile.introVideo.videoUrl.includes('youtu.be') ||
      profile.introVideo.videoUrl.includes('vimeo.com'));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
      {/* Header */}
      <div className="no-print flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-teal-700 dark:text-teal-400">
            Curriculum Vitae
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900 dark:text-white">
            Resume &amp; Introduction Video
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Last Updated: <strong className="text-navy-900 dark:text-white">{profile.resume.lastUpdated}</strong>
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {hasPdf ? (
            <a
              href={profile.resume.fileUrl}
              download={profile.resume.fileName}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy-900 dark:bg-teal-600 text-white text-sm font-semibold hover:bg-navy-800 dark:hover:bg-teal-500 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-sm font-semibold cursor-not-allowed"
              title="Upload public/resume.pdf and set profile.resume.fileUrl first"
            >
              <Download className="w-4 h-4" />
              <span>PDF Not Uploaded Yet</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 text-navy-900 dark:text-white text-sm font-semibold hover:border-teal-500 transition-colors"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save Sheet</span>
          </button>
        </div>
      </div>

      {/* Upload Instructions Notice */}
      {!hasPdf && (
        <div className="no-print flex items-start gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 text-xs text-slate-600 dark:text-slate-400">
          <Info className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
          <span>{profile.resume.note}</span>
        </div>
      )}

      {/* Printable Online Resume Sheet (generated strictly from editable data files) */}
      <section className="print-sheet rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-8 sm:p-10 shadow-card space-y-8">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-navy-900 dark:text-white">
              {profile.fullName}
            </h2>
            <p className="text-sm font-medium text-teal-700 dark:text-teal-400 mt-1">
              {profile.title} • {profile.academicYear}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {profile.institution} • {profile.location}
            </p>
          </div>
          {profile.email && (
            <div className="text-xs font-mono text-slate-600 dark:text-slate-300">
              {profile.email}
            </div>
          )}
        </div>

        {/* Summary */}
        <div>
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Profile Summary
          </h3>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {profile.intro}
          </p>
        </div>

        {/* Education */}
        <div>
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            Education
          </h3>
          <div className="space-y-3">
            {education.map((ed) => (
              <div key={ed.id} className="flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                <div>
                  <div className="font-bold text-navy-900 dark:text-white">{ed.branch}</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    {ed.institution}
                  </div>
                </div>
                <div className="text-xs font-mono text-slate-600 dark:text-slate-300 sm:text-right">
                  {ed.highlightValue ? `${ed.highlightLabel}: ${ed.highlightValue}` : ed.period}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience / Forum */}
        <div>
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            Activities &amp; Leadership
          </h3>
          <div className="space-y-2">
            {experience.map((exp) => (
              <div key={exp.id} className="flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                <div>
                  <span className="font-bold text-navy-900 dark:text-white">{exp.organization}</span>{' '}
                  <span className="text-slate-600 dark:text-slate-400">— {exp.role}</span>
                </div>
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  {exp.period}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Focus */}
        <div>
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            Technical Learning Areas
          </h3>
          <div className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
            {technicalSkillGroups.map((g) => (
              <p key={g.id} className="leading-relaxed">
                <strong className="text-navy-900 dark:text-white">{g.title}:</strong>{' '}
                {g.items.map((i) => i.name).join(', ')}
              </p>
            ))}
          </div>
        </div>

        {/* Projects & Concepts */}
        <div>
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            Projects, Exercises &amp; Concepts
          </h3>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            {projects.map((p) => (
              <li key={p.id}>
                <strong className="text-navy-900 dark:text-white">{p.title}</strong>{' '}
                <span className="font-mono text-[11px] text-teal-700 dark:text-teal-400">
                  [{p.status}]
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 text-[11px] text-slate-400">
          <FileText className="w-3.5 h-3.5" />
          <span>Online preview dynamically rendered from editable portfolio data files.</span>
        </div>
      </section>

      {/* Introduction Video Section */}
      <section className="no-print space-y-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-teal-700 dark:text-teal-400">
            Optional Media
          </span>
          <h2 className="mt-1 text-2xl font-bold text-navy-900 dark:text-white">
            {profile.introVideo.title}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {profile.introVideo.description}
          </p>
        </div>

        <div className="aspect-video rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 overflow-hidden flex items-center justify-center">
          {hasVideo ? (
            isEmbedVideo ? (
              <iframe
                src={profile.introVideo.videoUrl}
                title={profile.introVideo.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video
                src={profile.introVideo.videoUrl}
                poster={profile.introVideo.thumbnailUrl || undefined}
                controls
                className="w-full h-full object-cover"
              />
            )
          ) : (
            <div className="text-center p-8 space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center mx-auto text-teal-700 dark:text-teal-400">
                <Play className="w-6 h-6 ml-0.5" />
              </div>
              <div className="text-sm font-semibold text-navy-900 dark:text-white">
                {profile.introVideo.status}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                Add a local video in <code className="font-mono">public/assets/intro.mp4</code> or paste an embed URL inside{' '}
                <code className="font-mono text-teal-700 dark:text-teal-400">src/data/profile.js</code>.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
