import {
  Activity,
  BookOpen,
  Compass,
  Cpu,
  Lightbulb,
  MessageSquare,
  Wrench,
} from 'lucide-react';
import { hobbies } from '../data/hobbies';
import { usePageTitle } from '../hooks/usePageTitle';

const ICON_MAP = {
  Cpu,
  BookOpen,
  Activity,
  Lightbulb,
  MessageSquare,
  Wrench,
  Compass,
};

export function HobbiesPage() {
  usePageTitle('Hobbies & Interests', 'Personal interests and habits beyond engineering coursework.');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <div>
        <span className="font-mono text-xs uppercase tracking-wider text-teal-700 dark:text-teal-400">
          Beyond Academics
        </span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900 dark:text-white">
          Hobbies &amp; Personal Interests
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
          Interests and habits that support curiosity, balance, and continuous personal growth. Editable in{' '}
          <code className="font-mono text-teal-700 dark:text-teal-400">src/data/hobbies.js</code>.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {hobbies.map((hobby) => {
          const Icon = ICON_MAP[hobby.icon] || Compass;
          return (
            <div
              key={hobby.id}
              className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 shadow-subtle space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-teal-700 dark:text-teal-400 flex items-center justify-center">
                <Icon className="w-5 h-5" strokeWidth={1.8} />
              </div>
              <h2 className="text-base font-bold text-navy-900 dark:text-white">{hobby.title}</h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {hobby.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
