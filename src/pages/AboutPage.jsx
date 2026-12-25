import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, GraduationCap, MapPin, Target } from 'lucide-react';
import { profile } from '../data/profile';
import { SectionHeader } from '../components/ui/SectionHeader';
import { StatusBadge } from '../components/ui/Badge';
import { usePageTitle } from '../hooks/usePageTitle';

export function AboutPage() {
  usePageTitle('About Me', profile.about.summary);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
      {/* Intro Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 space-y-5">
          <span className="font-mono text-xs uppercase tracking-wider text-teal-700 dark:text-teal-400">
            About Me
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900 dark:text-white">
            Building a Strong Foundation in Electronics, Embedded Systems &amp; Software
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {profile.about.summary}
          </p>
          <div className="p-5 rounded-2xl border border-teal-200 dark:border-teal-900 bg-teal-50/70 dark:bg-teal-950/40">
            <div className="font-mono text-[11px] uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1.5">
              Learning Philosophy
            </div>
            <p className="text-sm text-navy-900 dark:text-slate-200 leading-relaxed">
              {profile.about.learningPhilosophy}
            </p>
          </div>
        </div>

        {/* Quick Profile Fact Card */}
        <aside className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 shadow-subtle space-y-4">
          <h2 className="text-sm font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Snapshot
          </h2>
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">Name</dt>
              <dd className="font-semibold text-navy-900 dark:text-white">{profile.fullName}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">Discipline</dt>
              <dd className="font-semibold text-navy-900 dark:text-white">{profile.title}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">Current Year</dt>
              <dd className="font-semibold text-navy-900 dark:text-white flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-teal-600" />
                {profile.academicYear}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">Institution</dt>
              <dd className="font-medium text-navy-900 dark:text-slate-200">
                {profile.institution}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">Location</dt>
              <dd className="font-medium text-navy-900 dark:text-slate-200 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-slate-400" />
                {profile.regionDetail}
              </dd>
            </div>
          </dl>
          <p className="text-[11px] text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
            Private contact details such as personal phone or home address are intentionally omitted.
          </p>
        </aside>
      </div>

      {/* Professional Strengths */}
      <section>
        <SectionHeader
          eyebrow="Strengths"
          title="How I Approach Engineering Work"
          description="Editable core habits and strengths guiding my learning and teamwork."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {profile.about.strengths.map((s) => (
            <div
              key={s.title}
              className="p-5 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 shadow-subtle"
            >
              <h3 className="text-base font-bold text-navy-900 dark:text-white">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Goals */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 sm:p-8 shadow-subtle">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-950/70 text-teal-700 dark:text-teal-400 flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-navy-900 dark:text-white">Short-Term Goals</h2>
          </div>
          <ul className="space-y-3">
            {profile.about.shortTermGoals.map((goal) => (
              <li key={goal} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <span>{goal}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 sm:p-8 shadow-subtle">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-400 flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-navy-900 dark:text-white">Long-Term Goals</h2>
          </div>
          <ul className="space-y-3">
            {profile.about.longTermGoals.map((goal) => (
              <li key={goal} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                <span>{goal}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Development Timeline */}
      <section>
        <SectionHeader
          eyebrow="Journey"
          title="Engineering Student Timeline"
          description="Progression from foundational studies to active ECE coursework and upcoming technical milestones."
          action={
            <Link
              to="/education"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 dark:text-teal-400 hover:underline"
            >
              <span>View Education Details</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          }
        />

        <div className="relative pl-6 border-l-2 border-slate-200 dark:border-slate-800 space-y-6">
          {profile.about.timeline.map((step) => (
            <div
              key={step.title}
              className="relative p-5 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 shadow-subtle"
            >
              <span
                className="absolute -left-[31px] top-6 w-3 h-3 rounded-full bg-teal-600 border-2 border-white dark:border-navy-950"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {step.period}
                </span>
                <StatusBadge
                  status={
                    step.status === 'In Progress'
                      ? 'Practicing'
                      : step.status === 'Completed'
                      ? 'Completed'
                      : 'Planned'
                  }
                  size="xs"
                />
              </div>
              <h3 className="text-base font-bold text-navy-900 dark:text-white">{step.title}</h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
